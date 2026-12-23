# health_adjustment_result_entry

> 要約: 1つのプールに適用された調整の一部分。変化量 `HealthDelta`、プールのタグ `PoolTag`、カテゴリ `Categories` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A slice of an adjustment as applied to one pool.
# Categories carries the entry's direction - damage_tag when the pool was damaged,
# healing_tag when it was healed - alongside the adjustment's tags.
health_adjustment_result_entry<native><public> := class<final><concrete>:
    var HealthDelta<native><public>:float = external {}

    var PoolTag<native><public>:?health_pool_tag = external {}

    var Categories<native><public>:[]tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `HealthDelta` | `var HealthDelta<native><public>:float = external {}` |  |
| `PoolTag` | `var PoolTag<native><public>:?health_pool_tag = external {}` |  |
| `Categories` | `var Categories<native><public>:[]tag = external {}` |  |

## 注意点
- 実験的（`@experimental`）な機能。
