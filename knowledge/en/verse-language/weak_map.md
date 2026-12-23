# weak_map

> Summary: A map that only allows reading and writing one entry at a time: no counting, iterating or reading the whole. It is the only type allowed as a module-level `var`, keyed by `session` or `player`.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
var M:weak_map(session, int) = map{}
var W:weak_map(int, int) = map{}
```

## Rules
| Code | Result |
|---|---|
| Module-level `weak_map(int, int)` | V3502 (the key is `session` or `player`) |
| `set M = map{}` on a module-level one | V3502 |
| `set M = map{}` on a local one | Passes |
| `.Length` / iterating with `for` | V3506 / V3524 |
| `ConcatenateMaps`, `=` | V3509 |
| Assigning a map to a weak_map / the reverse | Passes / V3510 |
| A non-comparable key | V3509 |
| Reading a missing key | Fails |

- `session` and `GetSession()` need `using { /Verse.org/Simulation }`.
- `weak_map(player, T)` is treated as save data; a project may have up to 6 persistent vars (checked in a v43.00 build). The type checker has no persistence settings and reports V3502 for this form.
- Keep runtime-only data in `weak_map(session, T)`.
- To visit every entry, keep a list in a separate array or map.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

var Visits:weak_map(session, int) = map{}

AddVisit()<transacts><decides>:int =
    Current := Visits[GetSession()] or 0
    set Visits[GetSession()] = Current + 1
    Visits[GetSession()]
```

## Common mistakes
- Keeping temporary player state in `weak_map(player, ...)` (it becomes save data).
- Writing `set M[K] = V` outside `if`.

## Related
- [map](map.md) / [var](var.md) / [set](set.md) / [persistable](persistable.md)
- [WeakMap scopes](../uefn/01_VerseLanguage/WeakMapScopes.md)
