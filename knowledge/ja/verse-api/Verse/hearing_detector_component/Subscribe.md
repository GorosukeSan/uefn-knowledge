# hearing_detector_component.Subscribe

> 要約: 受け取る entity と絞り込み関数を登録し、聞こえたイベントをその entity へ送る。cancelable を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
# Subscribes Receiver to hearing events.
# When a `hearing_detection_event` from this detector passes Filter, it is sent down to Receiver.
# Cancel the returned cancelable to unsubscribe.
Subscribe<public>(Receiver:entity, Filter:hearing_filter)<transacts>:cancelable = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `検出箱の中に passive emitter を置いて 0.3 秒 → Cancel 後に Emit` → `events=[] afterCancelAndEmit=[]`

## 仕様
- 実機: 検出箱の中に passive の emitter を置いて 0.3 秒待っても、`Cancel` 後に `Emit` しても、受け取ったイベントは `[]`（このときはイベントそのものが届いていない）。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

LoudSound(Event:hearing_detection_event)<reads><decides>:void =
    Event.HearingData.Loudness > 0.5

subscribe_example := class<final_super>(component):
    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Detector := Entity.GetComponent[hearing_detector_component]):
            # このエンティティが、大きな音だけを受け取る
            set Subscription = option{Detector.Subscribe(Entity, LoudSound)}
```
