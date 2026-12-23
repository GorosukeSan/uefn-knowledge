# Small idioms for failable expressions (logic conversion, defaults, map operations, change detection)

> Summary: Everyday patterns: turn a failable expression into a logic, give a default on failure, remove one entry from a map, and notify only on change by comparing with the previous value.
> Applies to: UEFN v43.00 | Confidence: Official docs

## Problem / Background
- Integer division, remainder and rounding in Verse (`Quotient[]`, `Mod[]`, `Floor[]`, `Round[]`) and map lookup and assignment are failable expressions and cannot be used as values as they are.
- As of v43.00 there is no API to remove a single entry from a map.
- Comparing options and handling "only on change" tend to become verbose.

## Solution

### 1. Failable expression → logic with `logic{}`
```verse
# fragment
Moved := logic{Character.TeleportTo[Pos, Rot]}
Unchanged := logic{Previous = Current}
if (not Unchanged?):
    Notify()
```
Do not write `if (expr) then true else false`. Test a logic with `X?` / `not X?` (do not write `X = false`). Inequality is `X <> Y`.

### 2. Give a failable expression a default with `or`
```verse
# fragment
Minutes := Floor[Seconds / 60.0] or 0
Rest := Mod[Total, 60] or 0
Dep := Entity.GetComponent[dep_component] or Err("missing")
```
One decimal place display: `Tenths := Round[Seconds * 10.0] or 0` → `"{Quotient[Tenths, 10] or 0}.{Mod[Tenths, 10] or 0}"`.

#### When a failure should become a default value
When it is enough to fill a failed calculation (NaN and so on) with a value that keeps the display intact, give a default with `or`.
```verse
using { /Verse.org/Simulation }

# A class that builds the remaining-time text. Called from the code that updates the UI
time_text_builder<public> := class:
    # Give the failable calculations (Floor / Mod / Round / Quotient) a default with or. No if needed
    BuildText<public>(Seconds:float):string =
        Minutes := Floor[Seconds / 60.0] or 0
        Rest := Mod[Floor[Seconds] or 0, 60] or 0
        Tenths := Round[Seconds * 10.0] or 0
        "{Minutes}:{Rest} ({Quotient[Tenths, 10] or 0}.{Mod[Tenths, 10] or 0}s)"

    # Caller: use the returned string directly for display
    ShowRemaining<public>(Seconds:float):void =
        Print(BuildText(Seconds))
```
(type-checked, v44.00)

### 3. int → float is `1.0 * I`
The kind of conversion you would accumulate in a loop is not needed.

### 4. Writing to a map and removing one entry
```verse
using { /Verse.org/Simulation }

# A generic function that removes one entry from a map (placed directly in a module). Returns a new map with every key except the one to remove
RemoveKey<public>(M:[k]v, Key:k where k:subtype(comparable), v:type):[k]v =
    var Kept:[k]v = map{}
    for (K -> V : M, K <> Key):
        if (set Kept[K] = V) {}  # writing to a map is a failable expression, so take it in an if
    Kept

# A class holding per-player subscriptions. Call Track from the join handling and Untrack from the leave handling
per_player_subscriptions<public> := class:
    var Subscriptions:[agent]cancelable = map{}

    Track<public>(Agent:agent, Subscription:cancelable):void =
        if (set Subscriptions[Agent] = Subscription) {}

    Untrack<public>(Agent:agent):void =
        if (Subscription := Subscriptions[Agent]):
            Subscription.Cancel()
        # replace it with the returned new map
        set Subscriptions = RemoveKey(Subscriptions, Agent)
```
(type-checked, v44.00)

Hold a per-player cancelable as `[agent]cancelable`, Cancel it on leave, then remove it with the above.

#### When a map write has no effect, or when reading a logic map
- Do not confuse `if (set M[K] = V) {}` (a write) with `if (M[K] = V) {}` (a comparison). If you forget `set`, the value is only compared and nothing is written.
- For a map whose values are logic, write `M[K]?`. `if (M[K])` only checks that the key exists and succeeds even when the value is `false`.
```verse
# fragment
var Done:[agent]logic = map{}
if (Done[Agent]?):      # only when the value is true
    Reward(Agent)
```

### 5. Failure filters in for
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# A component that inspects child entities and sibling components. Attach it to an entity
child_scanner_component<public> := class<final_super>(component):

    # The engine calls this when the entity enters the scene
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Meshes := FindMeshChildren()
        Print("children with a mesh: {Meshes.Length}")
        if (FirstMesh := FindFirstMeshChild[]):
            Print("found the first one")
        DisableAll()

    # When you want every matching element: for is an expression that returns an array.
    # A child whose GetComponent in the condition fails is just skipped
    FindMeshChildren<public>():[]entity =
        for (Child : Entity.GetEntities(), Child.GetComponent[mesh_component]):
            Child

    # When you want only the first one: write first in block form. If nothing matches, first itself fails
    FindFirstMeshChild<public>()<decides><transacts>:entity =
        first (Child : Entity.GetEntities(), Child.GetComponent[mesh_component]):
            Child

    # The condition is only a filter. Call Disable (a side effect) in the body
    DisableAll<public>():void =
        for (C : Entity.GetComponents(), Target := enableable[C]):
            Target.Disable()
```
(type-checked, v44.00)
Elements whose condition fails are skipped (Official docs: a for header is a failure context for each iteration). Use `first` when you want only the first one. `first` works in UEFN, but **it can only be written in block form (`C` on the line after `first (C : Candidates):`)**. The one-line form `first (C : Candidates): C` is read as a function definition and gives 3514 (Build-verified (v43.00)). The return value is the element type itself (not `?int`). If no element succeeds, `first` itself fails, so use it inside a failure context or `option{}`.

- **Elements that fail in a filter disappear silently**, so do not put a failable expression that reads unneeded information in a filter (Verified (v43.10)). A list of bots was built with `for (Bot : Bots, T := Bot.Avatar.GetTransform[])`, and a custom `GetTransform[]` (a `<decides>` function that reads the orientation from the controlling side; not a standard API) failed for bots with no orientation → those bots vanished from the list, and an AI concluded "there are no bots". Reading only the position (`GetPosition[]`) fixed it. Put only the information you truly need in a filter, and log when the count is lower than expected.
```verse
# NG: GetTransform fails for an element with no orientation, and the element vanishes
Snapshot := for (Bot : Bots, T := Bot.Avatar.GetTransform[]):
    T.Translation
# OK: read only the position
Snapshot := for (Bot : Bots, P := Bot.Avatar.GetPosition[]):
    P
```

### 6. Notify only when it changed
```verse
# fragment (CanGrab is a <decides> function defined elsewhere)
grab_watcher := class:                       # a var cannot be placed directly in a module, so hold it in a class
    StateChangedEvent<public>:event(logic) = event(logic){}
    var LastState:?logic = false             # always send the first time
    Check():void =
        Now := logic{CanGrab[]}
        if (not (LastState? = Now)):         # not yet sent (empty), or different from last time
            set LastState = option{Now}
            StateChangedEvent.Signal(Now)    # call Signal outside the if condition (the then side)
```
Equality of `?agent` values: `logic{A? = B? or (not A?, not B?)}`. To reset the state and resend, set `LastState` back to false.

### 7. Read data with a chain of failable expressions
For JSON and similar, chain `Parse[S]` → `AsObject[]` → `Fields[Key]` → `AsFloat[]` in one if condition, and go to else if anything fails. In case the number was stored as an int, write `AsFloat[] or 1.0 * AsInt[]`.

### 8. A generic lookup extension
```verse
# fragment (has_id is an interface with ID:string)
(Items:[]t where t:subtype(has_id)).FindByID<public>(ID:string)<decides><transacts>:t =
    Found := for (Item : Items, Item.ID = ID):
        Item
    Found[0]
```
Write a for on the right of an assignment in `{ }` form or block form.
Do not duplicate the same lookup function per system.

### 9. Additional notes from the official documentation
- (Official docs) Failure is not an exception but "no value produced". Rather than range-checking and then accessing, make the access itself the condition (`if (Item := Items[I])`).
- (Official docs) Failable expressions can only be written in a failure context (an if condition, a for header, the body of a `<decides>` function, etc.). Writing a bare `X := Find[Name]` in a function without `<decides>` gives 3512. If you give a default with `or`, you do not need an if (backs 2).
- (Official docs) `A? or B? or Default` tries from the left and returns the first value that succeeds. It can also serve as a cast fallback (`type_a[X] or type_b[X]`). If the left and right types are unrelated, the result is `any` (→ [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md), section 6).
- (Official docs) `MaybeObj?.Field` / `MaybeObj?.Method()` fails the whole expression when empty, and the method is not called. It chains as `A?.B?.C`. For an option of a tuple, `Pair?(0)` unwraps and accesses the element at once.
- (Official docs) Combining `<decides>` with a `?t` return value can express three outcomes: "processing failed", "succeeded with no match (empty option)" and "succeeded with a value".
- (Official docs) A `logic{}` whose content cannot fail (`logic{0}`) or is empty is a compile error. When returning success or failure, failing with `<decides>` is considered the more Verse-like style than a logic.
- (Official docs) `Floor` / `Round` and similar float → int functions fail on NaN and Inf, so call them with `[]` (the basis for 2). `Round` rounds to even (→ [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)).
- (Official docs) As of v43.00 there is no API to remove one map entry; rebuilding with a for is the official way (backs 4).

## Anti-patterns
- Writing `if ... else` every time just to use the result of a failable expression (`or` is enough).
- Distorting the structure to allow deletion, such as keeping a map as an array of options.

## Related
- [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)
- [FailableRollback](FailableRollback.md)
