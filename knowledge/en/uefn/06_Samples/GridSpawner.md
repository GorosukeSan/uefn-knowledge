# Spawn entities in a grid

> Summary: A sample for placing many copies of the same thing in rows and columns, such as floor tiles or targets.
> Applies to: UEFN v44.10

## Problem / Background

You want to lay out many identical objects from code and remove them in one step.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /UnrealEngine.com/BasicShapes }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Lays out child entities in a grid, with this entity as the corner
grid_spawner_component<public> := class<final_super>(component):
    # Count along forward
    @editable
    Rows<public>:int = 4

    # Count along left
    @editable
    Columns<public>:int = 4

    # Distance between centers (cm)
    @editable
    Spacing<public>:float = 150.0

    # Prefab to place. A standard cube when unset
    @editable
    CellPrefab<public>:?concrete_subtype(entity) = false

    # Upper limit per side
    MaxPerSide:int = 20

    var Holder:?entity = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Build()

    OnEndSimulation<override>():void =
        Clear()
        (super:)OnEndSimulation()

    Build<public>():void =
        Clear()
        Root := entity{}
        Entity.AddEntities(array{Root})
        set Holder = option{Root}
        for (Row := 0..Min(Rows, MaxPerSide) - 1, Column := 0..Min(Columns, MaxPerSide) - 1):
            Cell := MakeCell()
            Root.AddEntities(array{Cell})
            Cell.SetLocalTransform(CellTransform(Row, Column))

    Clear<public>():void =
        if (Root := Holder?):
            Root.RemoveFromParent()
        set Holder = false

    MakeCell():entity =
        if (PrefabType := CellPrefab?):
            PrefabType{}
        else:
            Cell := entity{}
            Cell.AddComponents(array{cube{Entity := Cell}})
            Cell

    CellTransform(Row:int, Column:int)<reads>:transform =
        transform:
            Translation := vector3{Forward := Row * Spacing, Left := Column * Spacing}
```


### How it flows
1. At the start, `Build` creates one holder entity.
2. It creates `Rows` x `Columns` cells, makes each a child of the holder and positions it.
3. Cleanup is just removing the holder.

What to place is in `MakeCell`, where is in `CellTransform`, and which cells is in the `for` of `Build`. Look, layout and thinning can each be changed in one place.

### Explanation
#### Put what you create under a holder
```verse
        Root := entity{}
        Entity.AddEntities(array{Root})
        set Holder = option{Root}
```
Instead of remembering every entity in an array, remember one parent. When the parent leaves the scene, its children leave with it, so cleanup is one call. It also keeps them apart from children `Entity` already had ([runtime entity construction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)).

#### Make Build give the same result however often it runs
```verse
    Build<public>():void =
        Clear()
```
`Build` is `<public>`, so another component can use it to rebuild. Without `Clear` first, a second grid would sit on the old one, and the stored reference would be overwritten, leaving the old grid with no way to be removed. `Clear` does nothing while `Holder` is empty, so the first run passes through it too.

#### Nest loops with two ranges in one `for`
```verse
        for (Row := 0..Min(Rows, MaxPerSide) - 1, Column := 0..Min(Columns, MaxPerSide) - 1):
```
The left one is the outer loop. Ranges include both ends, hence `- 1`. With `Rows` of 0 or less the range is empty and nothing is created, so no lower-bound `if` is needed. Only the upper bound is set, with `Min`.

To leave some cells out, add a condition to the same `for`. Nothing is done for a skipped cell, so skipping the body through the condition suits it better than an `if` inside ([for](../../verse-language/for.md)).

#### Stop runaway counts with a limit in code
```verse
    MaxPerSide:int = 20
```
The count is rows times columns, so one extra digit means thousands of entities. The limit is a constant rather than `@editable`, so it cannot be exceeded while entering values. A larger request is not an error; it is clamped to 20.

#### Take the prefab as an option and work without it
```verse
        if (PrefabType := CellPrefab?):
            PrefabType{}
        else:
            Cell := entity{}
            Cell.AddComponents(array{cube{Entity := Cell}})
            Cell
```
The `if` returns a value, so both branches end with an `entity`. `?concrete_subtype(entity)` is either an entity type that can be instantiated or nothing. The `cube` is created with `Entity := Cell` to name its owner, and added to that `Cell`. Cubes appear even when unset, so you can check the count and spacing before making a prefab.

#### Attach to the parent, then place relative to it
```verse
            Cell := MakeCell()
            Root.AddEntities(array{Cell})
            Cell.SetLocalTransform(CellTransform(Row, Column))
```
`SetLocalTransform` is relative to the parent. `CellTransform` need not know where in the world the grid is, and moving or rotating the owning entity keeps the layout. With `SetGlobalTransform` you would combine the corner position and rotation yourself.

#### Keep the position math apart from creation
```verse
    CellTransform(Row:int, Column:int)<reads>:transform =
        transform:
            Translation := vector3{Forward := Row * Spacing, Left := Column * Spacing}
```
It only maps a cell index to a position. Centering or a stepped layout is a change to this expression. `Row` and `Column` are `int`, and multiplying by the `float` `Spacing` gives a `float`.

### How to place it
1. Put an entity where the grid should start and add `grid_spawner_component`.
2. Set `Rows`, `Columns` and `Spacing` (distance between centers in cm).
3. For your own visuals, assign a prefab to `CellPrefab`.

### Variations

#### Checkerboard layout

```verse
for (Row := 0..Min(Rows, MaxPerSide) - 1, Column := 0..Min(Columns, MaxPerSide) - 1, Mod[Row + Column, 2] = 0):
    Cell := MakeCell()
    Root.AddEntities(array{Cell})
    Cell.SetLocalTransform(CellTransform(Row, Column))
```

Add `Mod[Row + Column, 2] = 0` to the `for` conditions; cells that fail are skipped.

#### Center the grid on the entity

```verse
CenteredTransform(Row:int, Column:int)<reads>:transform =
    transform:
        Translation := vector3:
            Forward := Row * Spacing - (Min(Rows, MaxPerSide) - 1) * Spacing * 0.5
            Left := Column * Spacing - (Min(Columns, MaxPerSide) - 1) * Spacing * 0.5
```

Call `CenteredTransform` instead of `CellTransform` in `Build`.

## Anti-patterns

The count multiplies: 20 by 20 is 400 entities, so start small and check the cost.

Remove the old holder before rebuilding, which is why `Build` calls `Clear` first. A `Spacing` smaller than the mesh makes cells overlap.

`CellPrefab` can also be a prefab with child entities. In v44.10 sessions, the children lined up correctly with their parents even when built from `OnBeginSimulation`. In v43.00, children stayed behind when the prefab was moved inside `OnBeginSimulation` ([OnBeginSimulation](../../verse-api/Verse/component/OnBeginSimulation.md)).

Keep `CellPrefab` in a class field, as this sample does. Writing `T{}` on a type received as a function parameter gives V3545 in the v43.00 editor build (step 6 of [Class and type design](../01_VerseLanguage/ClassAndTypeDesign.md)).

## Related
- [Runtime entity construction, prefabs, following, and cleanup](../02_SceneGraphDesign/RuntimeEntityConstruction.md)
- [Attaching several components of the same base to one entity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)
- [Island memory budget, profilers, streaming and draw calls](../05_Tooling_AIWorkflow/PerformanceMemoryAndProfiling.md)
- [Reuse placed props instead of creating new ones](ObjectPool.md)
