# Finding a Manager / Registry and declaring dependencies

> Summary: Put the generic functions that find a "one per world" service (player management, grid, registry and so on) and an "ancestor owner" in one place, and cache the result. Declare dependencies with `<decides>` and make the behavior when one is missing (failure or fallback) explicit. The one-line form of `first` gives 3514 / 3502 / 3547 / 3598, and the block form outside a failure context gives 3512.
> Applies to: UEFN v43.00

## Problem / Background
- Writing lookup functions in many places makes the scope (whole world or descendants) and the handling of failure inconsistent.
- The order of results from `FindDescendantComponents` is unspecified (stated in the digest). With several Managers of the same kind you cannot tell which one comes back.
- `FindDescendant*` **also includes the starting entity itself**. If a Manager collects the same type as itself, it picks itself up too.
- A collecting design does **nothing, with no error**, both when a class does not inherit the base and when the entity is not among the parent's descendants.

## Solution

### 1. Gather generic lookup functions in a common module
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

# self → recurse to parent
(E:entity).FindComponentUpward<public>(T:castable_subtype(t) where t:subtype(component))<decides><transacts>:t =
    if (C := E.GetComponent[T]) then C
    else E.GetParent[].FindComponentUpward[T]

# the first one under the SimulationEntity (a service locator that assumes one per world)
(E:entity).FindWorldSingleton<public>(T:castable_subtype(t) where t:subtype(component))<decides><transacts>:t =
    first (C : E.GetSimulationEntity[].FindDescendantComponents(T)):
        C
```
(type-checked, v44.00)
- **`first` can be used only in its block form**. The one-line form `first (C : Candidates): C` is read as a function definition and gives 3514 (the reserved word `first` cannot be a definition name) plus 3502 / 3547 / 3598 (the same inside `option{}`, in an `if` binding, and with a filter). The block form is a `<decides>` expression, so writing it outside a failure context gives 3512, while the body of a `<decides>` function or inside `option:` compiles. The return value is the element type itself (not `?int`). The function above is `<decides>`, so its body is a failure context and the block form compiles as is. Do not write the one-line form (`first (C : ...): C`).
- Named entry points (such as `GetParentFeature[]`) may stay as one-line wrappers for readability.
- Use world lookup only under the "one per world" assumption.

### 2. Limit registration and collection to your own descendants
When a Manager collects the things it manages, restrict it to `Entity.FindDescendantComponents` so it never picks things up from the whole world by mistake. You can then place the same mechanism several times. It also picks up the same type attached to its own entity, so either make the type of the managed things differ from the Manager's, or exclude with `C.Entity <> Entity`.
- A search result cached for a long time cannot follow changes in the scene and may go stale. Querying again when needed is more consistent (the cache in 4 is only for things that are "one per world" with a lifetime equal to the session).

### 3. Three ways to obtain a reference (standardize on one per project)
| Method | When to use |
|---|---|
| Ancestor lookup | Get the parent you belong to (a higher-level feature, a sequence and so on) |
| World lookup | A service that exists once in the world |
| `@editable Manager:entity` + `Manager.GetComponent[...]` | When you want to link explicitly by placement (needs setting in the editor) |

### 4. Cache the result as an option
```verse
var CachedRegistry:?registry_component = false
GetRegistry()<decides><transacts>:registry_component =
    if (C := CachedRegistry?) then C
    else:
        R := Entity.FindWorldSingleton[registry_component]
        set CachedRegistry = option{R}
        R
```

### 5. Require co-located dependencies with `<decides>`
For things that assume "a component on the same entity only", such as an ID, do not decide vaguely through ancestor lookup; return `Entity.GetComponent[T]` from a `<decides><transacts>` function. If it is not co-located it fails → nothing is processed. A version returning the default `""` cannot tell "not configured" from "empty", so do not use it.

### 6. Registry component: a cross-feature query point
A single registry in the world holds `[agent]logic` (whether in a state) or `[agent]runner`, and other features query it with `IsActive[Agent]` / `FindRunner[Agent]`. If it **behaves as "not applicable" when no registry exists**, nothing breaks even when it is not placed. To remove one entry from a map, rebuild it without that key.
```verse
Forget(Agent:agent):void =
    var Kept:[agent]runner = map{}
    for (Key -> Value : Runners, Key <> Agent):
        # a map set can fail, so it goes in the if condition; it succeeds here, so it is not rolled back
        if (set Kept[Key] = Value) {}
    set Runners = Kept
```

### 7. Fall back to the previous behavior when it is missing
Make new mechanisms behave "as before if not placed" (the old slot if no category is placed, immediate finish if no results screen is placed, and so on). Keep the direction so that higher-level features call lower-level functions and common parts do not depend on higher-level features.

### 8. You can also declare a mandatory dependency with a dummy initial value + Err
Initialize with `var M:manager_component = manager_component{Entity := entity{}}` and at startup do `set M = Entity.GetComponent[...] or Err("... is missing")`. You notice a configuration mistake at once, but avoid it in production, because `Err` is an unrecoverable runtime error that also stops other work started from the same device (section 10 of [Concurrency rules](../01_VerseLanguage/ConcurrencyRules.md)).

### 9. Do not silence failure branches
Always put a Print in an empty failure branch (zero items collected, lookup failure).

## Anti-patterns
- Calling `FindDescendantComponents` over the whole world and picking up components of the same kind that were placed elsewhere.
- Using the traversal order of descendants as an Index (the result changes when you reorder in the editor).
- Not caching lookup results and doing a full search every frame.
- Waiting with `Sleep(0.1)` because you want to run after another Manager's `OnBeginSimulation` / `OnSimulate` initialization (this does not guarantee order). Have the other side emit a "ready" event and Await it (→ common principle 3 in [Patterns for creating per-player entities / objects](PerPlayerEntityPattern.md), and the retry in [04_Gameplay_Platform/DeviceReferenceAndLookup](../04_Gameplay_Platform/DeviceReferenceAndLookup.md)).

## Related
- [Routing scene_event](SceneEventRouting.md)
- [Patterns for creating per-player entities / objects](PerPlayerEntityPattern.md)
- [04_Gameplay_Platform/DeviceReferenceAndLookup](../04_Gameplay_Platform/DeviceReferenceAndLookup.md)
