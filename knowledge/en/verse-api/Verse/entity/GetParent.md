# entity.GetParent

> Summary: Returns the parent entity of this entity. * The parent entity controls the lifetime of its child entities and components. When an entity is removed from the scene, all its child entities and components will be removed as well. * Method fails if there is currently no parent entity.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns the parent entity of this entity.
# * The parent entity controls the lifetime of its child entities and components. When an entity
# is removed from the scene, all its child entities and components will be removed as well.
# * Method fails if there is currently no parent entity.
GetParent<native><final><public>()<decides><reads>:entity
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetParent[] of a child added with AddEntities` → `parent`
- Partially verified (v44.00, in the editor): `GetParent[] of the simulation entity` → `fail`
- Partially verified (v44.00, in the editor): `GetParent[] of an entity that was not added anywhere` → `fail`
- Partially verified (v44.00, in the editor): `With parent P > child K > grandchild G, check the round trip from GetEntities()[0] and what you reach by following GetParent[] from the grandchild 1 to 3 times` → `viaList=t twoUp=t threeUpIsSim=t` — second direction: GetParent[] of a child added with AddEntities was the parent
- Verified (v44.00, in the editor; 2 ways: agreement with the parent of AddEntities and the round trip from GetEntities)

## Specification
- The simulation entity has no parent, so `GetParent[]` fails (UEFN editor record). Walking stops there, so it can be used to end a `loop` that repeats `GetParent[]`.

## Example
```verse
using { /Verse.org/SceneGraph }

my_entity := class<concrete>(entity){}

# 親が my_entity なら返す（親が無い・別の型なら失敗）
ParentAsMine(E:entity)<decides><reads>:my_entity =
    my_entity[E.GetParent[]]

# 根（シミュレーション entity）まで数える
Depth(E:entity):int =
    var N:int = 0
    var Cur:entity = E
    loop:
        if (P := Cur.GetParent[]):
            set Cur = P
            set N += 1
        else:
            break
    N
```
