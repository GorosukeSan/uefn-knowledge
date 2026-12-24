# sight_filter
> 要約: 視覚のイベントを受け取るかどうかを決める関数の型です。[sight_detector_component](../sight_detector_component/README.md)の`Subscribe`に渡します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
関数が成功したイベントだけが届きます。味方を無視する、近い相手だけに反応する、といった条件をここに書くと、受け取る側の処理が短くなります。

## 使い方
敵のタグが付いた相手だけを受け取ります。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

enemy_tag<public> := class(tag){}

enemy_watch_component<public> := class<final_super>(component):
    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Detector := Entity.GetComponent[sight_detector_component]):
            set Subscription = option{Detector.Subscribe(Entity, OnlyEnemies)}

    OnEndSimulation<override>():void =
        if (Active := Subscription?):
            Active.Cancel()
        set Subscription = false
        (super:)OnEndSimulation()

    OnlyEnemies(Event:sight_detection_event)<decides><reads>:void =
        Target := Event.DetectedEntity.GetEntity[]
        Target.ContainsTag[enemy_tag]
```

全部受け取るなら、`AnySight(Event:sight_detection_event)<decides><reads>:void = {}`のように、中身を空にします。

## 動きと注意点
フィルターは、見失ったときの`Inactive`にも使われます。`Active`だけを通すと、見失ったことがわからなくなります。

`<reads>`なので、中で変数を書き換えられません。回数を数えるような処理は、`OnReceive`に書きます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Predicate invoked per sight_detection_event. The event is delivered to the subscriber only when the filter succeeds.
sight_filter<public> := type {_(:sight_detection_event)<decides><reads>:void}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関連
- [sight_detector_component](../sight_detector_component/README.md)
- [sight_detection_event](../sight_detection_event/README.md)
