# entity.GetEntities

> Summary: Returns the child entities belonging to this entity which are accessible from the calling context. * This method only gets the direct entity children. To query multiple levels down the entity structure use the Find* query methods instead.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns the child entities belonging to this entity which are accessible from the calling context.
# * This method only gets the direct entity children. To query multiple levels down the entity structure use
# the Find* query methods instead.
GetEntities<native><final><public>()<reads>:[]entity
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- v44.00: `GetEntities().Length of an entity with 1 child and 1 grandchild` → `1`
- v44.00: `Order of GetEntities() when added in the order A, B, C` → `ABC`
- v44.00: `With 1 child and 1 grandchild, compare the GetEntities() length with the recursive descendant count, and whether the grandchild's GetParent[] is the parent or the child` → `direct=1 descAll=3 gParentIsK=t gParentIsP=f` — second direction: GetEntities().Length was 1 (grandchildren are not included)

## Specification
- Removing a child with RemoveFromParent removes it from the next `GetEntities()`. The grandchildren of the removed child stay attached to it (UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }

# 直下の子の数
ChildCount(E:entity):int =
    E.GetEntities().Length

# 先頭の子（いなければ失敗）
FirstChild(E:entity)<decides><reads>:entity =
    E.GetEntities()[0]
```
