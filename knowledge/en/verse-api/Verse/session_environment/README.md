# session_environment

> Summary: Specifies what type of environment the current session is in.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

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
- v44.00: `Compare Environment() with session_environment.Edit / Live using =` → `isEdit=true isLive=false`

## Specification
- `Edit`: a session started inside UEFN. `Private`: playtest. `Live`: published version (digest description).
- in a UEFN session `Edit` and `=` are true, `Live` and `=` are false.
