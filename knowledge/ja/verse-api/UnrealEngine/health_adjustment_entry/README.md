# health_adjustment_entry

> 要約: 適用する体力の変化量 `HealthDelta` と、調整の種類を表すカテゴリ `Categories` をまとめたクラス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# The health delta to apply plus categories describing the adjustment.
health_adjustment_entry<native><public> := class<final><concrete><reads>:
    HealthDelta<native><public>:float = external {}

    Categories<native><public>:[]tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `HealthDelta` | `HealthDelta<native><public>:float = external {}` |  |
| `Categories` | `Categories<native><public>:[]tag = external {}` |  |

## 注意点
- 実験的（`@experimental`）な機能。
