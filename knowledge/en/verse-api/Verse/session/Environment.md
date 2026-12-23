# session.Environment

> Summary: session.Environment
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
(Session:session).Environment<native><public>()<transacts>:session_environment
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- Extension function: call `X.Environment(...)` on a value of `session`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetSession().Environment() in a UEFN session` → `Edit`

## Specification
- `session_environment` in the digest: `Edit` = a session started inside UEFN, `Private` = playtest, `Live` = published version.
- Partially verified: in a UEFN session `Environment()` is `Edit`. Comparing with `session_environment.Edit` and `=` gives true, and with `Live` false.

## Example
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

IsLive():logic =
    if (GetSession().Environment() = session_environment.Live):
        return true
    false
```
