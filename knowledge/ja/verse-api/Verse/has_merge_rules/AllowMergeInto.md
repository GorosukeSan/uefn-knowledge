# has_merge_rules.AllowMergeInto

> 要約: 同じ entity に付けた component でこれを実装すると、CanMergeInto / MergeInto の判定に参加できる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
AllowMergeInto<public>(TargetEntity:entity)<decides><reads>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `自分側に has_merge_rules（Allow=true / false）を付けて CanMergeInto` → `allow=ok deny=fail`

## 仕様
- 自分側の component に付けた実装が `true`（成功）なら `CanMergeInto` は成功、`false`（失敗）なら失敗した（UEFN 実機の記録: `allow=ok deny=fail`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

using { /Verse.org/Simulation }

# 同じ親の entity どうしだけ合流を許す
same_parent_rules := class<final_super>(component, has_merge_rules):
    AllowMergeInto<override>(TargetEntity:entity)<decides><reads>:void =
        Entity.GetParent[] = TargetEntity.GetParent[]
```
