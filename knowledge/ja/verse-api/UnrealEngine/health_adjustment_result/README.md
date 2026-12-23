# health_adjustment_result

> 要約: 処理された体力調整イベントの結果。プールごとの結果 `Results` と余り `Excess` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# The outcome of a processed health adjustment event.
health_adjustment_result<native><public> := class<final><concrete>:
    var Results<native><public>:[]health_adjustment_result_entry = external {}

    var Excess<native><public>:[]health_adjustment_entry = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Results` | `var Results<native><public>:[]health_adjustment_result_entry = external {}` |  |
| `Excess` | `var Excess<native><public>:[]health_adjustment_entry = external {}` |  |

## 注意点
- 実験的（`@experimental`）な機能。
