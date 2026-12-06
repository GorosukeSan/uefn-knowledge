# has_objective_contributors

> 要約: 貢献したエージェントを追跡する目標型に実装するインターフェース。`Contributors` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Implement on an objective type that tracks contributing agents.
has_objective_contributors<native><public> := interface:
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
