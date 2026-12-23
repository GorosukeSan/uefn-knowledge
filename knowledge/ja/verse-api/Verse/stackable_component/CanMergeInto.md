# stackable_component.CanMergeInto

> 要約: この entity を相手へ合流できるなら成功。自分自身へは常に失敗。両方向で確かめる必要がある。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Succeeds if this entity can be merged into the target entity. Merging an entity with itself will always fail. Note that merging should be checked in both directions!
CanMergeInto<native_callable><public>(TargetEntity:entity)<decides><reads>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `basic_stackable 同士 / 自分 / stackable の無い entity へ CanMergeInto` → `AtoB=ok self=fail toPlain=fail`

## 仕様
- `basic_stackable_component` 同士は成功、自分自身は失敗、`stackable_component` の無い entity は失敗（UEFN 実機の記録: `AtoB=ok self=fail toPlain=fail`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 両方向で確かめる
CanMerge(A:stackable_component, B:stackable_component)<reads>:logic =
    if (A.CanMergeInto[B.Entity], B.CanMergeInto[A.Entity]) then true else false
```
