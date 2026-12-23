# stackable_component.MergeInto

> 要約: この entity のスタックを相手へ合流させる。TargetAmount で量を指定できる。合流できなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Attempts to merge this entity into the specified entity. Fails if entities cannot be merged.
# If TargetAmount is specified, only that amount will try to be merged into this entity. By default, the entire stack will try to merge.
# If the specified amount is invalid, the merge will fail.
MergeInto<native_callable><public>(TargetEntity:entity, ?TargetAmount:?int = external {})<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `A(2) を B(3) へ MergeInto（量の指定なし）` → `ok A=0 B=5 AinScene=false`
- 片側だけ確認（v44.00 実機）: `A(5) を B(1, Max3) へ TargetAmount := option{1} で MergeInto` → `ok A=4 B=2`
- 片側だけ確認（v44.00 実機）: `A(5) を B(2, Max3) へ全量 MergeInto（入りきらない）` → `ok A=4 B=3`

## 仕様
- `A(2)` を `B(3)` へ全量合流させると `A=0 B=5`、A はシーンから外れる（UEFN 実機の記録）。`A(5)` を `B(1, Max=3)` へ `TargetAmount := option{1}` で合流させると `A=4 B=2`。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# A を B へ、最大 N 個だけ合流させる
MergeSome(A:stackable_component, B:stackable_component, N:int)<transacts>:logic =
    if (A.MergeInto[B.Entity, ?TargetAmount := option{N}]) then true else false
```
