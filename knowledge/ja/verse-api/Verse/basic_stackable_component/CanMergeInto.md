# basic_stackable_component.CanMergeInto

> 要約: （basic_stackable_component）この entity を相手へ合流できるなら成功。自分自身へは常に失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Succeeds if this entity can be merged into the target entity. Merging an entity with itself will always fail.
CanMergeInto<override>(TargetEntity:entity)<decides><reads>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定同士 / split_prefab_type の違う相手 / 逆向き / 上限まで埋まった相手` → `sameDefault=ok toOtherPrefab=fail otherToA=fail fullTarget=ok`

## 仕様
- 既定同士（どちらも `split_prefab_type = entity`）は成功し、プレハブ型の違う相手へは失敗、逆向きも失敗する（UEFN 実機の記録: `sameDefault=ok toOtherPrefab=fail otherToA=fail`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 2 つの stackable が互いに合流可能か
Compatible(A:stackable_component, B:stackable_component)<reads>:logic =
    if (A.CanMergeInto[B.Entity], B.CanMergeInto[A.Entity]) then true else false
```
