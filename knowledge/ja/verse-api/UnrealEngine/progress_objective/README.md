# progress_objective

> 要約: 必要な閾値に向かう数値の進捗を追跡し、`Progress >= RequiredProgress` で完了する `objective`。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Progression`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Tracks numeric progress toward a required threshold; complete when `Progress >= RequiredProgress`.
# A commanded `Complete()` succeeds at any progress and does not advance it.
progress_objective<native><public> := class((/Verse.org:)Progression.objective):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Progress` | `var<private> Progress<native><public>:float = external {}` | Current progress toward `RequiredProgress`; an authored value is clamped to `[0, RequiredProgress]` at activation. Write it with `SetProgress`. |
| `RequiredProgress` | `var<private> RequiredProgress<native><public>:float` | Target progress for completion; an authored value is not clamped, and `0` reads complete from activation. Write it with `SetRequiredProgress`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetProgress](GetProgress.md) | Returns progress in `"X / Y"` format. |
| [SetProgress](SetProgress.md) | Sets current progress, clamped to `[0, RequiredProgress]`. |
| [SetRequiredProgress](SetRequiredProgress.md) | Sets the target progress; a negative or NaN value becomes `0`. Lowering it below `Progress` re-clamps `Progress` to the |
