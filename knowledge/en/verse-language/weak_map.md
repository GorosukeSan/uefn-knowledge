# weak_map

> Summary: A map that only allows reading and writing one entry at a time: no counting, iterating or reading the whole. It is the only type allowed as a module-level `var`, keyed by `session` or `player`.
> Applies to: UEFN v44.10

## Syntax
```verse
var M:weak_map(session, int) = map{}     # module level

F():void =
    var W:weak_map(int, int) = map{}     # a local one accepts any comparable key
```

## Rules
| Code | Result |
|---|---|
| Module-level `weak_map(int, int)` | V3502 (the key is `session` or `player`) |
| Module-level `weak_map(agent, int)` | V3502 |
| Module-level `var X:int` or `var X:[int]int` | V3502 (only `weak_map` is allowed) |
| `set M = map{}` on a module-level one | V3502 |
| Reading a module-level one whole, `X := M` | V3502 |
| `set M = map{}` on a local one | Passes |
| `.Length` / iterating with `for` | V3506 / V3524 |
| `ConcatenateMaps`, `=` | V3509 |
| Assigning a map to a weak_map / the reverse | Passes / V3509 (V3510 as a return value) |
| A non-comparable key | V3509 |
| Reading a missing key | Fails |

- `session` and `GetSession()` need `using { /Verse.org/Simulation }`.
- `weak_map(player, T)` is treated as save data; a project may have up to 6 persistent vars (v43.00 build), of which at most 3 may have a value type that is not a class, such as `weak_map(player, int)`. A type checker outside UEFN reports V3502 for this form if it has no persistence settings.
- In a module-level `weak_map(player, T)`, `T` must be [persistable](persistable.md); an ordinary class is V3502. `weak_map(session, T)` accepts ordinary classes and structs.
- Local variables and class fields do not have the key restriction: `weak_map(agent, int)` compiles there.
- Reading or writing persistent data with a player who has left is a runtime error, not a failure. Check `Player.IsActive[]` first ([WeakMap scopes](../uefn/01_VerseLanguage/WeakMapScopes.md)).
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
- Writing `set M[K] = V` outside a failure context.

## Related
- [map](map.md) / [var](var.md) / [set](set.md) / [persistable](persistable.md)
- [WeakMap scopes](../uefn/01_VerseLanguage/WeakMapScopes.md)
