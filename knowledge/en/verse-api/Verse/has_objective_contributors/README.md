# has_objective_contributors

> Summary: Implement on an objective type that tracks contributing agents.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Progression`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Implement on an objective type that tracks contributing agents.
has_objective_contributors<native><public> := interface:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Contributors` | `var<protected> Contributors<native><public>:[]agent = external {}` | Contributing agents, one record per `AddContributor` call. Write them through `AddContributor` / `RemoveContributor`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [AddContributor](AddContributor.md) | Records `Agent` as a contributor. |
| [RemoveContributor](RemoveContributor.md) | Records that `Agent` no longer contributes. |
