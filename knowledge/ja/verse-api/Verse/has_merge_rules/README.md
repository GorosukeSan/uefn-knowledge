# has_merge_rules

> 要約: エンティティのマージに参加するコンポーネントが実装するマージルール用インターフェース。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Merge Rules Interface. Implemented by components that want to participate in entity mergeability checks.
has_merge_rules<public> := interface<unique>:
    AllowMergeInto<public>(TargetEntity:entity)<decides><reads>:void = external {}

    OnMergeInto<public>(TargetEntity:entity, MergeAmount:int)<transacts>:void = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AllowMergeInto](AllowMergeInto.md) |  |
| [OnMergeInto](OnMergeInto.md) |  |

## 仕様
- UEFN 実機で、自分側の component に付けた実装の `AllowMergeInto` が `true` を返すと `CanMergeInto` が成功、`false` で失敗した（UEFN 実機の記録）。`OnMergeInto` には合流した量が渡った（`amount=2`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

using { /Verse.org/Simulation }

# 「ロック中」の entity は合流させない component
lock_rules := class<final_super>(component, has_merge_rules):
    var Locked:logic = true
    AllowMergeInto<override>(TargetEntity:entity)<decides><reads>:void =
        Locked = false
```
