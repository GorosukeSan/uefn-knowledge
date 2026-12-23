# sight_detector_component.Subscribe

> 要約: 受け取る entity と絞り込み関数を登録し、見えたイベントをその entity へ送る。cancelable を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
# Subscribes Receiver to sight events.
# When a `sight_detection_event` from this detector passes Filter, it is sent down to Receiver.
# Cancel the returned cancelable to unsubscribe.
Subscribe<public>(Receiver:entity, Filter:sight_filter)<transacts>:cancelable = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `前方 500 の箱（sight emitter）を 0.5 秒 → 真後ろへ動かして 0.5 秒` → `inCone=[S:Active] afterMoveBehind=[S:Active,S:Inactive]`

## 仕様
- 実機: 前方 500 の箱は視野に入って `[S:Active]`、真後ろへ動かすと `[S:Active,S:Inactive]`（見失うと `Inactive`）。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

ClearlySeen(Event:sight_detection_event)<reads><decides>:void =
    Event.SightData.Clarity > 0.5

subscribe_example := class<final_super>(component):
    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Detector := Entity.GetComponent[sight_detector_component]):
            set Subscription = option{Detector.Subscribe(Entity, ClearlySeen)}
```
