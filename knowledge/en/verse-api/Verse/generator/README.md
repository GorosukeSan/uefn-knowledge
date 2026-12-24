# generator

> Summary: generator
> Applies to: UEFN v44.10 | Module:

## Declaration
```verse
generator(t)        # Expression that makes a built-in type. Written with parentheses
```
- You can add a type alias (`int_gen := generator(int)`).

## What it can do
| Style | Result |
|---|---|
| `for (X : G) { ... }` | Can be taken out one at a time. Filter (`for (X : G, X > 1)`), cast (`for (C : G, M := mesh_component[C])`), and chaining two (`for (A : G, B : A.FindDescendantEntities(entity))`) also work |
| `A := for (X : G) { X }` | Converts to an array `[]t`. When you need the count, an index, `Last[]` etc., use it in this form |
| Types of arguments, return values and local constants | `F(G:generator(t))`, `F():generator(entity) = E.FindDescendantEntities(entity)`, `G := E.Find...()` |
| Passing with a widened element type (covariance) | `generator(mesh_component)` → `generator(component)` and `generator(entity)` → `generator(any)` pass |
| Function with type arguments | `ToArray(G:generator(t) where t:type):[]t = for (X : G) { X }` passes |
| Iterate the same value twice with `for` | Passes the type check (for the runtime result, see "Runtime contents") |

## What you cannot do
| Style | Error |
|---|---|
| `G.Length` | 3506 (Unknown member `Length` in `generator(...)`) |
| `G[0]`, `set G[0] = ...` | 3509 (the only candidate of `operator'()'` is an array) |
| Passing, returning or initializing an array as `generator(t)` (`F(array{1, 2})`, `X:generator(int) = array{}`) | 3509 / 3510 (`[]t` is not a subtype of `generator(t)`). The same with older compilers equivalent to UEFN 43.00 |
| Putting `generator(t)` into `[]t` (`A:[]int = G`) | 3510 |
| Looping with `sync (X : G)`-`race`-`rush` | 3552 ("Concurrent macro with iterator is not currently supported". Same for arrays) |

## Form of `I -> X : G`
- For arrays, `I` of `I -> X : A` is the index (`int`), but with `generator`, **both `I` and `X` are element types** (the compiler uses both key and value as the element type). To count the index, convert to an array and loop with `I -> X : A`, or count with `var`.
- It is not a type error, so 3509 appears only where `I` is used as `int`.

## Effects
- A function that uses `var` like `for (X : G) { set N += 1 }` needs `<allocates>` or more (this is the rule of `var`, unrelated to generators).

## Runtime contents
- The order is each API's search order, with no published rule. Do not rely on the order.

## Why it is separate from arrays
No official explanation from Epic has been found. What follows is organized by basis.
- The name `generator` has been reserved since the first version of Verse as "a word reserved for future use" (`ReservedFuture`), and became usable as a type in FN 29.30.
- The array version of tag search, `GetCreativeObjectsWithTag(s)` (which returns `[]creative_object_interface`), became `@deprecated` and was replaced by the generator version, `FindCreativeObjectsWithTag` (v43.12 digest).
- If the return type is only "something you can loop over with `for`", user code does not change even if the contents are later made lazy (search only as much as you iterate, and stop searching the rest if you exit early). If `[]t` were returned from the start, users would use `Length` and indexing, so making it lazy would break them.
**Community explanation (unofficial)**
- On the Epic developer forums (2024-11), a user (not an Epic staff member) answered "because performance problems were found with arrays". There is no official confirmation.
**Relation to the current implementation**
- In the current UEFN (v43.12), it returns an array that has already collected everything at the time of the call (→ "Runtime contents"). So there is almost no downside to turning it into an array before use.

## Public APIs that return a generator (v43.12 digest)
| Package | Function | Element type |
|---|---|---|
| `/Verse.org/SceneGraph` | `(entity).FindDescendantEntities(entity_type)`, `FindAncestorEntities(entity_type)` | `entity_type` |
| (same) | `(entity).FindDescendantEntitiesWithComponent(component_type)`, `FindAncestorEntitiesWithComponent(component_type)` | `entity` |
| (same) | `(entity).FindDescendantComponents(component_type)`, `FindAncestorComponents(component_type)` | `component_type` |
| (same) | `(entity).FindDescendantEntitiesWithTag(tag_type)`, `FindAncestorEntitiesWithTag(tag_type)` | `entity` |
| (same) | `(entity).FindOverlapHits(...)` (3 kinds) | `overlap_hit` |
| (same) | `(entity).FindSweepHits(...)` (3 kinds) | `sweep_hit` |
| `/Fortnite.com/...` | `(creative_device / creative_device_base / npc_behavior / entity).FindCreativeObjectsWithTag(...)` (two kinds each: tag type and tag value) | `creative_object_interface` |
| `/UnrealEngine.com/...` | `FindItems()` (`<reads>`) | `entity` |
| (same) | `FindInventories()` (`<reads>`) | `inventory_component` |
- In `<epic_internal>` there are `mesh_component.GetMaterials()` (`generator(material)`) and `listenable(generator(collision_hit))`-type collision events (→ `EpicInternal/Verse/mesh_component/`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

# Gather and count all descendant meshes
CountMeshes(Root:entity)<transacts>:int =
    Meshes := for (C : Root.FindDescendantComponents(mesh_component)) { C }
    Meshes.Length

# Only the first one is wanted
FirstTagged(Root:entity, T:castable_subtype(tag))<transacts><decides>:entity =
    All := for (E : Root.FindDescendantEntitiesWithTag(T)) { E }
    All[0]

# Generic function that takes a generator as is and turns it into an array
ToArray(G:generator(t) where t:type):[]t = for (X : G) { X }
```

## Notes
- When you need the count, the first element or an index, first make an array with `for`. Keep the result as an array if you use it many times (calling the search again runs the search each time).
- A class field can be of type `generator(t)`, but an array cannot be given as its initial value, so in practice it can only hold an engine return value.
