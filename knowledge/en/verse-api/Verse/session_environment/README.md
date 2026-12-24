# session_environment
> Summary: Tells whether the island is running as an editing session, a playtest or the published version.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## When to use it
Get it with `GetSession().Environment()`. It prevents debug buttons and texts from slipping into the published version.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# Succeeds unless this is the published version
IsDebugAllowed()<transacts><decides>:void =
    GetSession().Environment() <> session_environment.Live

ShowDebugText():void =
    if (IsDebugAllowed[]):
        Print("Debug display")
```

Writing "show unless `Live`" instead of "show only in `Edit`" lets you check things in playtests too. You can try V-Bucks purchases in `Edit` and in playtests too. According to the official documentation, no V-Bucks are deducted there and purchased entitlements are removed when the session ends ([Marketplace](../../UnrealEngine/Marketplace/README.md)).

## Declaration
```verse
# Specifies what type of environment the current session is in.
session_environment<native><public> := enum:
    # The current session is in an Edit environment for an experience, such as a session started within UEFN.
    Edit
    # The current session is in a Private environment for an experience, such as a playtest.
    Private
    # The current session is in a Live environment for an experience.
    Live
```

## Values
| Value | Description |
| --- | --- |
| `Edit` | A session started from UEFN. |
| `Private` | A playtest. |
| `Live` | The published version. |

## Related
- [Keeping debug features out of the published version](../../../uefn/04_Gameplay_Platform/DebugFeaturesAndPublishSafety.md)
