# tick_events

> 要約: 毎フレームの処理を、物理の前と後のどちらで実行するかを選べます。`component`の`TickEvents`から使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
| 使う方 | 合う処理 |
| --- | --- |
| `PrePhysics` | 物理に影響を与える処理。押す向きや、目標の位置を決める |
| `PostPhysics` | 物理の結果を使う処理。物理で動いた物を追いかける、位置を測る |

物理との前後関係を気にしないなら、`OnSimulate`の中の`loop`と`Sleep(0.0)`で足ります。1秒に数回でよい処理まで、毎フレームにしないようにしましょう。

## 使い方
物理で転がるボールの真上に、名札を表示し続ける例です。ボールの位置が決まったあとに動かしたいので、`PostPhysics`を使います。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

name_tag_component<public> := class<final_super>(component):
    @editable
    Ball:?entity = false

    @editable
    HeightCentimeters:float = 120.0

    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set Subscription = option{TickEvents.PostPhysics.Subscribe(OnPostPhysics)}

    OnEndSimulation<override>():void =
        if (Active := Subscription?):
            Active.Cancel()
        (super:)OnEndSimulation()

    OnPostPhysics(DeltaSeconds:float):void =
        if (Target := Ball?):
            Above := Target.GetGlobalTransform().Translation + vector3{Up := HeightCentimeters}
            # 位置だけ合わせて、名札の回転と大きさは変えない
            Current := Entity.GetGlobalTransform()
            NewTransform := transform:
                Translation := Above
                Rotation := Current.Rotation
                Scale := Current.Scale
            Entity.SetGlobalTransform(NewTransform)
```

始まるときにサブスクライブし、受け取った`cancelable`を`OnEndSimulation`で`Cancel()`します。

## 動きと注意点
どちらも1フレームに1回届きます。30fpsほどのセッションでは、1秒間にそれぞれ30回でした（v44.00）。引数は前のフレームからの経過秒なので、速度に掛けて移動量を出します。

## 宣言
```verse
# Describes discrete phases of a frame update. Subscribe to members of the tick_events object to run code before or after the physics system has updated your object, allowing you to affect or react to these updates.
tick_events<native><public> := class<epic_internal>:
    # Listen `PrePhysics` to run your code before the physics system has updated your object this frame.
    PrePhysics<native><public>:execution_listenable = external {}

    # Listen `PostPhysics` to run your code after the physics system has updated your object this frame.
    PostPhysics<native><public>:execution_listenable = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `PrePhysics` | `execution_listenable` | 物理の更新の前に届く |
| `PostPhysics` | `execution_listenable` | 物理の更新の後に届く |

## 関連
- [execution_listenable](../execution_listenable/README.md)
- [component](../component/README.md)
