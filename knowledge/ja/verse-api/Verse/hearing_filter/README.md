# hearing_filter

> 要約: 各 `hearing_detection_event` に対して呼ばれる述語型。`<decides><reads>` で、失敗するとイベントは購読者に届かない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Predicate invoked per `hearing_detection_event`.
# The event is delivered to the subscriber only when the filter succeeds.
hearing_filter<public> := type {_(:hearing_detection_event)<decides><reads>:void}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 注意点
- 実験的（`@experimental`）な機能。
