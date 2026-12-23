# sense_detection_state

> 要約: 知覚イベントが持つ、検出ライフサイクルの段階を表す列挙型（`enum<open>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Detection lifecycle stage carried on every perception event.
sense_detection_state<native><public> := enum<open>:
    # Continuous detection begins.
    Active
    # Continuous detection ends.
    Inactive
    # A single fire-and-done detection with no begin/end pairing.
    Instant
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 注意点
- 実験的（`@experimental`）な機能。
