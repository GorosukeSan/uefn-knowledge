# has_objective_contributors

> Summary: Implement on an objective type that tracks contributing agents.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Progression`

## Declaration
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

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Contributors` | `var<protected> Contributors<native><public>:[]agent = external {}` | Contributing agents, one record per `AddContributor` call. Write them through `AddContributor` / `RemoveContributor`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [AddContributor](AddContributor.md) | Records `Agent` as a contributor. |
| [RemoveContributor](RemoveContributor.md) | Records that `Agent` no longer contributes. |

## Specification (declarations)
- Editor record: calling `AddContributor` twice with the same player takes `Contributors.Length` from 1 → 2 (duplicates remain as separate records).
- Editor record: doing `RemoveContributor` while empty does nothing (length 0), and after 2 Adds and 1 Remove, 1 item remains.
