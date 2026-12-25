# component.OnEndSimulation

> 要約: `component`が動き終わるときに呼ばれます。`OnBeginSimulation`で始めたサブスクライブを解除し、作った物を片付ける場所です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/Playspaces }

# 参加した人の数だけ、明かりを並べて出す
player_lights_component<public> := class<final_super>(component):
    @editable
    SpacingCentimeters:float = 100.0

    var Lights<private>:[]entity = array{}
    var JoinSubscription<private>:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            # もういる人のぶんを先に出してから、これから来る人を待つ
            for (Player : Playspace.GetPlayers()):
                OnJoined(Player)
            Subscription := Playspace.PlayerAddedEvent().Subscribe(OnJoined)
            set JoinSubscription = option{Subscription}

    OnEndSimulation<override>():void =
        if (Subscription := JoinSubscription?):
            Subscription.Cancel()
        set JoinSubscription = false
        for (Light : Lights):
            Light.RemoveFromParent()
        set Lights = array{}
        (super:)OnEndSimulation()

    OnJoined(Player:player):void =
        NewLight := entity{}
        NewLight.AddComponents(array{sphere_light_component{Entity := NewLight}})
        Entity.AddEntities(array{NewLight})
        Offset := transform{Translation := vector3{Left := Lights.Length * SpacingCentimeters}}
        NewLight.SetLocalTransform(Offset)
        set Lights += array{NewLight}
```

`(super:)OnEndSimulation()`は最後に呼びます。始まりと逆の順で、自分の片付けを済ませてから親の片付けに渡す形です。

## 動きと注意点
呼ばれるのは、親ごと外されたときも含めて`entity`がシーンから外れたとき、`RemoveFromEntity()`したとき、エクスペリエンスがリセットされたときです。このとき`OnSimulate`はもう止まっていて、中の`defer`も先に済んでいます（`race`と同じ関数に書いた`defer`には例外があります。[OnSimulate](OnSimulate.md)）。

`OnBeginSimulation`まで進まなかった`component`では呼ばれません。その前に外される可能性があり、`OnAddedToScene`で何かを作っているなら、片付けは`OnRemovingFromScene`に書きます。

ほかの`entity`やデバイスのイベントをサブスクライブしているときは、特に忘れないでください。解除しないと、自分が外れたあとも関数が呼ばれ続けることがあります（[Subscribeのcancelable管理](../../../uefn/01_VerseLanguage/SubscriptionLifecycle.md)）。

## 宣言
```verse
# Called when the component ends simulation within the scene.
# * Simulation ends on a component when the experience resets, the parent entity is removed from the scene.
# * Cached TickEvents cancelables should be canceled in `OnEndSimulation`.
# * `OnSimulate` task will be canceled before `OnEndSimulation` is called.
# * `OnEndSimulation` is only called on components that have already had `OnBeginSimulation` called.
OnEndSimulation<native><native_callable><protected>():void
```
