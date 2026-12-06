# session_environment

> Summary: Specifies what type of environment the current session is in.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation`

## Declaration
```verse
# Specifies what type of environment the current session is in.
session_environment<native><public> := enum:
```

## Values
```verse
Edit  # The current session is in an Edit environment for an experience, such as a session started within UEFN.
Private  # The current session is in a Private environment for an experience, such as a playtest.
Live  # The current session is in a Live environment for an experience.
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Compare Environment() with session_environment.Edit / Live using =` → `isEdit=true isLive=false`
