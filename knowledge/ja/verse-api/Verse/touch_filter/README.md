# touch_filter
> 要約: 触れたイベントを受け取るかどうかを決める関数の型です。[touch_detector_component](../touch_detector_component/README.md)の`Subscribe`に渡します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
関数が成功したイベントだけが届きます。たとえば、触れ始めだけを受け取りたいときは次のように書きます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Perception }

OnlyTouchStart(Event:touch_detection_event)<decides><reads>:void =
    Event.DetectionState = sense_detection_state.Active
```

絞り込まないなら、本体を`{}`にすると必ず成功します。離れたことも知りたいときに、触れ始めだけを通さないよう気を付けてください。

## 動きと注意点
`<reads>`なので、中で変数を書き換えられません。数を数えるような処理は、受け手の`OnReceive`に書きます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Predicate invoked per touch_detection_event; deciding delivers the event to the subscriber.
touch_filter<public> := type {_(:touch_detection_event)<decides><reads>:void}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関連
- [touch_detector_component](../touch_detector_component/README.md)
- [touch_detection_event](../touch_detection_event/README.md)
