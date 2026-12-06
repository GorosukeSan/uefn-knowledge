# touch_filter

> 要約: Predicate invoked per touch_detection_event; deciding delivers the event to the subscriber.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Predicate invoked per touch_detection_event; deciding delivers the event to the subscriber.
touch_filter<public> := type {_(:touch_detection_event)<decides><reads>:void}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 宣言
```verse
# /Verse.org/Perception
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Predicate invoked per touch_detection_event; deciding delivers the event to the subscriber.
touch_filter<public> := type {_(:touch_detection_event)<decides><reads>:void}
```

## 書き方（ビルドで確認（v43.12 実機））
```verse
# 全部通す
AcceptAllTouch(E:touch_detection_event)<decides><reads>:void = {}

# 始まりだけ通す（例）
AcceptBeginOnly(E:touch_detection_event)<decides><reads>:void =
    E.DetectionState = sense_detection_state.Active
```
- 本体が空の `{}` で「常に成功」になる（ビルドが通った）。
- `<reads>` なので、フィルタの中で状態を書き換えられない。数えたり記録したりするのは受け手の `OnReceive` で行う。
- 2 つ目の例もビルドが通った（`=` で enum を比べる形。ビルドで確認（v43.12））。実行はしていない。

## 関連
- [touch_detector_component.Subscribe](../touch_detector_component/Subscribe.md) / [touch_detection_event](../touch_detection_event/README.md)
