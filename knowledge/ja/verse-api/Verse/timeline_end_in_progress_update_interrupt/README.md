# timeline_end_in_progress_update_interrupt

> 要約: Indicates that a timeline update was not run because the timeline is currently being ended.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Timeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# Indicates that a timeline update was not run because the timeline is currently being ended.
timeline_end_in_progress_update_interrupt<native><public> := class(timeline_update_interrupt):
```

- `@available {MinUploadedAtFNVersion := 4410}`（v44.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
（未検証）
