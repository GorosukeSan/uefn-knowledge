# Rules for values vs. references, mutability and containers (array / map / option / tuple)

> Summary: structs, arrays, maps and tuples are value types and are copied on every assignment, argument pass and store. Classes are shared by reference. Whether something can be updated depends on whether "everything along the path is a var". Maps keep insertion order and only some types can be keys. Refer to this when deciding whether to hold player state as a struct or a class, and when updating containers.
> Applies to: UEFN v43.00

## Problem / Background
- Passing an array or map to a function and changing it inside does not affect the caller.
- Modifying a struct / map you took out does not change the original container.
- If the same class instance is placed in several places, a change in one place is visible in all of them.

## Solution

### 1. Value types and reference types
| Kind | Assignment / argument / storage | Example |
|---|---|---|
| struct, array, map, tuple | Copied (independent afterwards) | A map taken out with `Y := X[0]` is unaffected by a later `set X[0][K] = ...` |
| class | Reference shared | Changing a var field through one of `array{C, C}` is visible through both |
- `set A[0] = 3` internally creates a new array.
- Use a class for state you want to share (per-player progress, etc.) and a struct for values you want to pass as a snapshot.

For state you want to share (class), and for values passed as a snapshot (struct):
```verse
using { /Verse.org/Simulation }

# A value passed as a snapshot is a struct (it is copied)
score_snapshot<public> := struct:
    Points<public>:int = 0
    RoundIndex<public>:int = 0

# State you want to share is a class (the reference is shared)
player_progress<public> := class:
    var Points<public>:int = 0

# A class managing progress. Call Register from the join code, AddPoints from the scoring code and TakeSnapshot from the round-end code
progress_manager<public> := class:
    var Progress:[player]player_progress = map{}

    # Create the state in one place on join
    Register<public>(Player:player):void =
        if (set Progress[Player] = player_progress{}) {}

    # Because it is a class, setting a var field through the retrieved reference also changes the state in the map
    AddPoints<public>(Player:player, Amount:int):void =
        if (State := Progress[Player]):
            set State.Points += Amount

    # A struct is a value, so the snapshot does not change even if the original state changes after it is returned
    TakeSnapshot<public>(Player:player, RoundIndex:int):?score_snapshot =
        if (State := Progress[Player]):
            option{score_snapshot{Points := State.Points, RoundIndex := RoundIndex}}
        else:
            false
```
(type-checked, v44.00)

### 2. Whether it can be updated depends on "the whole path"
- A class field's mutability is decided by `var` in the class definition. Putting the object in a var variable does not let you `set` a non-var field; conversely, a var field can be changed even through a non-var variable.
- A nested update (`set A.B.C = 1`) is an error unless every variable and field along the path is var.
- To `set S.X = ...` on a `var S:my_struct`, the struct needs `<computes>` (a struct with effects is an error). A var struct is deeply mutable (fields of nested structs and arrays can be `set` too).
- Tuple elements cannot be `set`. Replace the whole thing, as in `set T = (70, T(1))`. If there are many updates, use a struct instead of a tuple.
- `var` requires a type annotation (`var X := 0` is not allowed). Locals need an initial value; var fields of a class / interface can omit it and be given at construction.
- Reading a var needs `<reads>`, and `set` needs `<reads><writes>` (effectively `<transacts>`). A `<computes>` function cannot read a var.

### 3. Evaluation order of `set`
- A compound assignment (`set A[Inc()] += 1`) evaluates the left side once.
- `set` fixes the left side (target and index) before the right side. Even if you modify the index variable inside a block on the right, the target stays at the original index. Do not touch variables involved in the target or index from inside the right side.

### 4. Arrays
- `set A[I] = V` fails when out of range, so it needs a failure context (`if (set A[I] = V) {}`). Append with `set A += array{V}`.
- Methods that can fail (called with `[]`): `Find`, `RemoveFirstElement`, `Remove`, `ReplaceFirstElement`, `ReplaceElement`, `Insert`, `Slice`. Methods that cannot fail: `RemoveAllElements`, `ReplaceAllElements`, `ReplaceAll`, `Concatenate`. All return a new array and leave the original unchanged.
- `Slice[Start, End)` excludes End. It fails on negative values, out-of-range values, or Start > End; Start = End gives an empty array.
- `Last[]` (fails if empty) and `Last[OffsetFromLast]` (fails if `Length <= OffsetFromLast` or negative), which take from the end, were added in v43.00 (they did not exist up to v42). `[1,2,3].Last[]` = 3, `Last[1]` = 2, and an empty array and `Last[3]` fail (for name-collision cautions see [Name collisions, module visibility, and unique file names](NameResolutionAndModules.md)). `Insert[]` and `Concatenate(Arrays:[][]t)` (a module function) are also in the v43 digest.
- For sorting, use the standard `SortBy(Array, Less)` (stable sort, `/UnrealEngine.com/Temporary`). `Less` is `<computes><decides>` and succeeds "if Left should come first". Shuffling is `Shuffle(Input)<transacts>`. To pick just one random element from an array, use `A[GetRandomInt(0, A.Length - 1)]` rather than `Shuffle(A)[0]` (which reorders everything and builds a new array each time). Removing one key from a map with `ConcatenateMaps` inside a loop is O(n²) (for a single removal, rebuild once with the for form in [Small idioms for failable expressions](FailableIdioms.md), section 4).
- An empty `array{}` / `map{}` takes its element type from the type annotation, so without an annotation the type cannot be determined.
- A `generator(...)` (returned by `FindCreativeObjectsWithTag` and others) has neither `Length` nor indexing (3506). To count, count inside a for, or turn it into an array first with `for (X : G) do X`. You also cannot pass an array as a `generator`.
- A module-level constant cannot be `array{ some_struct{...} }` (3512). Build the struct array inside a function and return it. Call that function outside for clauses and failure contexts, and use the result after receiving it into a local.

### 5. Maps
- `set M[K] = V` adds the key if absent and updates in place, keeping position, if present. `set M[K] += V` fails if the key is absent. Merely reading does not add a key. A nested `set M[A][B] = 1` fails as a whole if an intermediate key is missing.
- There is no API to remove a single key, even in the v44.10 digest. Build a new map with `for (K -> V : M, K <> Target)` (→ [Small idioms for failable expressions](FailableIdioms.md), section 4).
- Iteration is in insertion order. Maps with the same keys and values but a different order are not equal under `=`. In `ConcatenateMaps(A, B)`, B's values win.
- Types usable as keys: comparable types. Plain classes / interfaces are not allowed (with `<unique>` they work by identity). Arrays and maps cannot be keys (string is the exception). Structs (all fields valid key types), tuples, enums and options are allowed.
- Maps are covariant, so a `[dog]int` can be treated as an `[animal]int`, but you cannot `set` with a supertype key. If you hold players as `agent`, you cannot write into a `[player]` map. Cast first, then write.

How to update arrays and maps (4 and 5):
```verse
using { /Verse.org/Simulation }

# A class holding a waiting queue and a points table. Call each function from the code of another feature
queue_board<public> := class:
    var Queue:[]int = array{}
    var Points:[int]int = map{}

    # Append to an array with += array{...}
    Join<public>(ID:int):void =
        set Queue += array{ID}

    # Receive a write that may be out of range in an if
    Replace<public>(Index:int, ID:int):void =
        if (set Queue[Index] = ID) {}

    # Array methods return a new array. Replace the original variable with set
    Leave<public>(ID:int):void =
        if (Index := Queue.Find[ID], NewQueue := Queue.RemoveElement[Index]):
            set Queue = NewQueue

    # map: set M[K] = V adds if absent and updates if present (set M[K] += V fails when the key is absent)
    AddPoint<public>(ID:int):void =
        Current := Points[ID] or 0
        if (set Points[ID] = Current + 1) {}

    # Return the result as the return value (changing an array passed as an argument is not reflected in the caller)
    TopThree<public>():[]int =
        Queue.Slice[0, 3] or Queue
```
(type-checked, v44.00)

### 6. weak_map
- `Length`, iteration with `for` and `ConcatenateMaps` are all compile errors. Only single-key lookup and update. Keep data you need to loop over for everyone in a separate array or map.
- For module-scope `var weak_map` see [Choosing a weak_map key](WeakMapScopes.md) and [Requirements for persistable types and rules for schema changes](PersistableTypeRules.md).

### 7. option and tuple
- `option{F[]}` turns a failure into an empty option (`false`), and `X?` turns an option into an expression that can fail.
- `option{1, 2}` is an option of a tuple, and `option{1; 2}` is an option of the last value, 2. Braces such as `{A, B}` are also a tuple with a comma, and the last value with a semicolon or newline.
- Passing one tuple to a multi-argument function expands it. A function taking one `[]t` can be called as `Sum(1, 2, 3)`.
- `<allocates>` is needed when creating a value with identity, such as a `<unique>` class or one containing var fields. Creating one twice with the same arguments gives values that are not equal under `=`.

### 8. Range `..`
`1..5` includes 5. `5..1` runs zero times. A range can only be used inside an iteration such as `for`; putting it in a variable or passing it as an argument is an error. int only.

## Anti-patterns
- Receiving an array or map as an argument, modifying it inside, and assuming the caller sees the change.
- Taking an element out of a struct array, modifying it, and assuming the array changed.
- Doing `set` on a `[player]` map with an `agent`-typed value as the key.

## Related
- [Name collisions, module visibility, and unique file names](NameResolutionAndModules.md)
- [Small idioms for failable expressions](FailableIdioms.md)
- [Choosing a weak_map key](WeakMapScopes.md)
- [Requirements for persistable types and rules for schema changes](PersistableTypeRules.md)
