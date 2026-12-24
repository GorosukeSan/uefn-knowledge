# timeline_end_in_progress_update_interrupt
> 要約: [timeline](../timeline/README.md)の`End`が動いている途中に`Update`を呼んだときに、エンジンが返す理由です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Timeline`

## 使いどころ
区間の`End`の中から同じ`timeline`を進めようとすると、この理由でエラーになり、進みません（v44.10）。終わったら続けて次を動かしたい場合は、`timeline`の`End`から戻ったあとに`Update`を呼びます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# Indicates that a timeline update was not run because the timeline is currently being ended.
timeline_end_in_progress_update_interrupt<native><public> := class(timeline_update_interrupt):
```

- `@available {MinUploadedAtFNVersion := 4410}`（v44.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関連
- [timeline](../timeline/README.md)
- [timeline_reentrant_update_interrupt](../timeline_reentrant_update_interrupt/README.md)
