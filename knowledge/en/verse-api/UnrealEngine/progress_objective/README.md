# progress_objective

> Summary: Tracks numeric progress toward a required threshold; complete when `Progress >= RequiredProgress`. A commanded `Complete()` succeeds at any progress and does not advance it.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Progression`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Tracks numeric progress toward a required threshold; complete when `Progress >= RequiredProgress`.
# A commanded `Complete()` succeeds at any progress and does not advance it.
progress_objective<native><public> := class((/Verse.org:)Progression.objective):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Progress` | `var<private> Progress<native><public>:float = external {}` | Current progress toward `RequiredProgress`; an authored value is clamped to `[0, RequiredProgress]` at activation. Write it with `SetProgress`. |
| `RequiredProgress` | `var<private> RequiredProgress<native><public>:float` | Target progress for completion; an authored value is not clamped, and `0` reads complete from activation. Write it with `SetRequiredProgress`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetProgress](GetProgress.md) | Returns progress in `"X / Y"` format. |
| [SetProgress](SetProgress.md) | Sets current progress, clamped to `[0, RequiredProgress]`. |
| [SetRequiredProgress](SetRequiredProgress.md) | Sets the target progress; a negative or NaN value becomes `0`. Lowering it below `Progress` re-clamps `Progress` to the |
