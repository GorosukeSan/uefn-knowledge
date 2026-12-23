# health_adjustment_modifier

> 要約: 個々の調整エントリを評価して変更後のエントリを返すモディファイア（`modifier(health_adjustment_entry)` を継承）。`Context`・`Target`・`Pool` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Modifiers evaluate individual adjustment entries: real entry in, modified entry out
# (health_adjustment_entry is <reads>-constructible, so a <reads> body can build the modified entry).
# Evaluation state (Context/Target/Pool) is delivered through vars at the time of adjustment evaluation.
health_adjustment_modifier<public> := class(modifier(health_adjustment_entry)):
    var Context<protected>:?health_adjustment_context = external {}

    var Target<protected>:?entity = external {}

    var Pool<protected>:?health_pool_entry = external {}

    PreEvaluate<public>(InContext:?health_adjustment_context, InTarget:?entity, InPool:?health_pool_entry)<transacts>:void = external {}

    PostEvaluate<public>()<transacts>:void = external {}

    Evaluate<override>(InValue:health_adjustment_entry)<reads>:health_adjustment_entry = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Context` | `var Context<protected>:?health_adjustment_context = external {}` |  |
| `Target` | `var Target<protected>:?entity = external {}` |  |
| `Pool` | `var Pool<protected>:?health_pool_entry = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [PreEvaluate](PreEvaluate.md) |  |
| [PostEvaluate](PostEvaluate.md) |  |
| [Evaluate](Evaluate.md) |  |

## 注意点
- 実験的（`@experimental`）な機能。
