# session_environment

> Summary: Specifies what type of environment the current session is in.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation`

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

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Compare Environment() with session_environment.Edit / Live using =` → `isEdit=true isLive=false`

## Specification
- `Edit`: a session started inside UEFN. `Private`: playtest. `Live`: published version (digest description).
- Partially verified: in a UEFN session `Edit` and `=` are true, `Live` and `=` are false.
