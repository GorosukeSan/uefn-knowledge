# InputPriorities (module-level functions and values)

> Summary: InputPriorities (module-level functions and values)
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Input/InputPriorities`

## Values
| Name | Declaration | Description (digest) |
| --- | --- | --- |
| `Modal` | `Modal<public>:rational = external {}` | Highest priority, for example confirmation dialogs. |
| `Menu` | `Menu<public>:rational = external {}` | Full-screen states such as pause, inventory, or shop. |
| `HUD` | `HUD<public>:rational = external {}` | Overlays that coexist with the world, such as radial menus and quick-slots. |
| `Game` | `Game<public>:rational = external {}` | Primary gameplay interaction. Lowest predefined priority. |

## Functions

## Behavior in the editor
(Unverified)
