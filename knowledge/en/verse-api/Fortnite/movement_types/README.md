# movement_types (module)

> Summary: An old module that held the movement types as values. It is deprecated; use [movement_type](../movement_type/README.md).
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI/movement_types`

## What to use instead
Change `movement_types.Running` to `movement_type.Running`. Only the final `s` goes; you pass it the same way. Sprinting (`movement_type.Sprinting`) is not in this module.

## Behavior and notes
The two values remain so that existing code keeps working.

## Values
| Name | Type | Description |
| --- | --- | --- |
| `Walking` | `movement_type` | Walk |
| `Running` | `movement_type` | Run |

## Related
- [movement_type](../movement_type/README.md)
