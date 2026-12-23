# has_objective_contributors

> 要約: 貢献したエージェントを追跡する目標型に実装するインターフェース。`Contributors` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Implement on an objective type that tracks contributing agents.
has_objective_contributors<native><public> := interface:
    # Records `Agent` as a contributor.
    AddContributor<native_callable><public>(Agent:agent)<transacts>:void = external {}

    # Records that `Agent` no longer contributes.
    RemoveContributor<native_callable><public>(Agent:agent)<transacts>:void = external {}

    # Contributing agents, one record per `AddContributor` call.
    # Write them through `AddContributor` / `RemoveContributor`.
    var<protected> Contributors<native><public>:[]agent = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Contributors` | `var<protected> Contributors<native><public>:[]agent = external {}` | Contributing agents, one record per `AddContributor` call. Write them through `AddContributor` / `RemoveContributor`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddContributor](AddContributor.md) | Records `Agent` as a contributor. |
| [RemoveContributor](RemoveContributor.md) | Records that `Agent` no longer contributes. |

## 仕様（宣言）
- 実機の記録: 同じプレイヤーで `AddContributor` を 2 回呼ぶと `Contributors.Length` は 1 → 2（重複は別の記録として残る）。
- 実機の記録: 空の状態で `RemoveContributor` すると何も起きず（長さ 0）、2 回 Add して 1 回 Remove すると 1 件残る。
