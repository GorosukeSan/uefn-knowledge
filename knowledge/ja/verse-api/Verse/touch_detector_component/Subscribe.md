# touch_detector_component.Subscribe（@experimental）

> 要約: 受け取る entity と絞り込み関数を登録し、触れたイベントをその entity へ送る。cancelable を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception/touch_detector_component`

## 宣言
```verse
# /Verse.org/Perception/touch_detector_component
# Subscribe Receiver to touch events from this detector. Filter runs against each event; deciding delivers to Receiver.OnReceive (via SendDown).
# Cancel the returned cancelable to unsubscribe. On the first subscriber the detector wires up its mesh collision listeners.
Subscribe<public>(Receiver:entity, Filter:touch_filter)<transacts>:cancelable = external {}
```

## 引数・戻り値
| 引数 | 型 | 内容 |
|---|---|---|
| `Receiver` | `entity` | イベントを受ける entity。その component の `OnReceive` が呼ばれる |
| `Filter` | [touch_filter](../touch_filter/README.md) | イベントごとに呼ばれる `<decides><reads>` の関数。成功したものだけ届く |
- 戻り値: `cancelable`。`Cancel()` で解除。最後の購読者が解除すると mesh の衝突イベントの購読も外れる。

## 失敗・効果
- `<transacts>`。失敗しない。

## 実機での挙動
（v43.12）
- 次の形でコンパイル・実行できた（`Subscribe` の呼び出しと `Cancel()` は実行時エラーなし）。イベントは来なかった。
```verse
AcceptAllTouch(E:touch_detection_event)<decides><reads>:void = {}   # 空の本体で「常に成功」

touch_receiver := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Touch := touch_detection_event[SceneEvent]):
            # Touch.DetectionState / Touch.Emitter / Touch.TouchData.Hit
            false           # true を返すと伝播が止まる
        else:
            false

# 使う側
Sub := Detector.Subscribe(ReceiverEntity, AcceptAllTouch)
...
Sub.Cancel()
```
- 片側だけ確認（v44.00 実機）: `検出箱へ上から箱（touch_emitter 付き、keyframed で 0.4 秒）を通す → 受け取った状態の列。Cancel 後にもう一度通す` → `events=[] afterCancel=[]`

## 注意点
- `listenable.Subscribe` には「関数の引数で受け取った関数をそのまま渡すと UEFN でエラー 3502」という既知の制約がある。この `Subscribe` で同じことが起きるかは未検証。ここではモジュールレベルの関数を直接渡した。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

AnyTouch(Event:touch_detection_event)<reads><decides>:void =
    Event.DetectionState = sense_detection_state.Active

subscribe_example := class<final_super>(component):
    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Detector := Entity.GetComponent[touch_detector_component]):
            set Subscription = option{Detector.Subscribe(Entity, AnyTouch)}
```
