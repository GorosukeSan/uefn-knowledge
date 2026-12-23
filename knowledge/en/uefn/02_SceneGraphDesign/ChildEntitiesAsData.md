# Using child entities as configuration data (instead of array @editable)

> Summary: Express candidate lists, ordered lists and branching trees as "child entities + components" instead of @editable arrays. You configure them just by duplicating and reordering in the editor or through MCP, and because one element = one entity, MCP / Python can also edit and generate them.
> Applies to: UEFN v43.00 | Confidence: Partially verified

## Problem / Background
- As of v43.00, an @editable array of Verse class instances cannot have elements added through MCP ([EditableDesign](EditableDesign.md)).
- Array @editable is awkward to reorder and duplicate in the editor.
- What MCP / Python can do reliably is "place entities as a tree", "attach and detach components" and "set scalar @editable on components". Element operations on arrays get in the way of automation.

## Solution

### 1. Replace an array @editable with "element component + container component"
```verse
# fragment
# Avoid: @editable AllowedIds:[]string = array{}

allowed_id_component<public> := class<final_super>(component):
    @editable
    Id<public>:string = ""

allowed_id_list_component<public> := class<final_super>(component):
    GetIds<public>():[]string =
        for (Child : Entity.GetEntities(), Item := Child.GetComponent[allowed_id_component]):
            Item.Id
```
Build it like this in the Outliner. To add an element, just duplicate a child entity.
```
List (allowed_id_list_component)
├─ Item (allowed_id_component)  Id = "A"
├─ Item (allowed_id_component)  Id = "B"
└─ Item (allowed_id_component)  Id = "C"
```

### 2. Provide a generic function that looks only at direct children
```verse
# fragment
(E:entity).GetChildComponents<public>(T:castable_subtype(t) where t:subtype(component)):[]t =
    for (Child : E.GetEntities(), C := Child.GetComponent[T]):
        C
```
- Uses: mode candidates, waypoints to loop through, transition conditions, lists of granted items, items shown together with a HUD.
- `GetEntities()` returns only direct children. To search several levels, use `FindDescendantComponents` and the like. `FindDescendant*` **also includes the starting entity itself in the result** (the digest comment says "including `InEntity`"; declared in the digest), so go through `GetEntities()` when you want only children.

### 3. Use an explicit `Order:int` for ordering
- Some implementations treated "child order = candidate order", and others made it explicit with an `Order` field.
- Order guarantees: `FindDescendant*` / `FindAncestor*` / tag search return results in an unspecified order that may change in the future (declared in the digest). The order of `GetEntities()` is not described, so treat it as not guaranteed. This also matches an observation in a real project that "using collection order as an Index changes the result when you reorder in the editor".
- **If order matters, give elements an `Order` and traverse independently of the stored order** (FindNextStep in [GameLoopStepPattern](GameLoopStepPattern.md)).
- Do not assume that an editor array or the order of children is ascending (traverse milestone tables and the like independently of order as well).

#### Sample: reading the children in Order

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }
using { /UnrealEngine.com/Temporary }

step_item_component<public> := class<final_super>(component):
    @editable
    Order<public>:int = 0

    @editable
    Label<public>:string = ""

step_list_component<public> := class<final_super>(component):
    # collect from direct children and sort by ascending Order
    GetSteps<public>()<transacts>:[]step_item_component =
        Steps := for (Child : Entity.GetEntities(), Item := Child.GetComponent[step_item_component]):
            Item
        SortBy(Steps, IsEarlier)

    IsEarlier<private>(Left:step_item_component, Right:step_item_component)<decides><computes>:void =
        Left.Order < Right.Order

    OnSimulate<override>()<suspends>:void =
        for (Step : GetSteps()):
            Print(Step.Label)
            Sleep(1.0)
```
(type-checked, v44.10)

Put child entities under the entity with `step_list_component`, add `step_item_component` to each, and set `Order` and `Label`. Reordering in the Outliner does not matter because `Order` decides the sequence. It is type-checked only and has not been run in UEFN.

### 4. Express the "kind" of an element with component derivatives too
When elements should behave differently (next / reset / abort / finish, for example), split the component attached to the element entity into derivatives. From MCP you choose the kind by "which derivative to attach" (see 7 in [EditableDesign](EditableDesign.md)).

### 5. The parent assigns waypoints
Keep waypoint components as pure markers; the parent collects the waypoints among its descendants, assigns "one waypoint per player" and moves each player exactly once. If every waypoint handles everyone on the same event, each player is moved / respawned once per waypoint and the final position depends on the order events arrive in. Also decide the overflow behavior, such as leaving players beyond the number of waypoints where they are.

### 6. Express a branching tree (dialogue and the like) with the entity hierarchy
Turn the selection result into an int and call every action component (reward, continuation) whose value matches among "the direct children of the entity holding the currently displayed content". The continuation component holds the next content, and from then on you dispatch to its children → the branching has the same shape as the Outliner hierarchy.

### 7. Build UI with one element = one entity
Line up buttons and labels as components on child entities, and have the parent collect them with `FindDescendantComponents` to build the UI.

### 8. Types and migration order when replacing an existing class array with child entities (Build-verified (v43.00))
- For "a list of other entities" inside an element component (products, targets, waypoints), use **`[]entity`** instead of a class array such as `[]id_reference` (as of v43.00, the only array type confirmed to be writable through MCP). If the reading side converts it into a reference class such as `id_entity_reference{Entity := …}`, the existing processing works unchanged.
- Make multi-line text a single `string` with `@editable_text_box: MultiLine := true` and split on newlines (MCP writing of `[]string` is Unverified; splitting a string can be written with `for (Ch : Text)`).
- For order, put a `has_order` interface (`GetOrder():int`) and `SortByOrder(Items:[]t where t:subtype(has_order))` in the common layer and have the element components implement it.
- Migrate by reading in the order "children if present, otherwise the old array, otherwise the preset in code" and keep the old path. Behavior does not change until you place the children, so this can go in with a build alone. Placement and deleting the old array are separate jobs ([05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)).
- Example targets: menu tabs, menu categories, introduction pages, dialogue nodes (choices are grandchild entities).

### 9. When an array and child entities coexist, check which one is used first; do not stuff everything into one big package
- If you keep the old array as a fallback for compatibility, fixing the array may not change the display (if child entities exist, only the children are used). Write which side takes priority in a comment, and confirm by reading the level with MCP (see 4 in [SingleSourceOfTruth](SingleSourceOfTruth.md)).
- Even among child-entity settings, some references cannot be written through MCP (asset references and the like). An NPC's character-definition asset reference could not be set through MCP (v43.00) in any format we tried and had to be done by hand in the editor. Put these in the migration plan as "items to ask for in the editor".
- Putting a large number of entities and components into one entity package means touching anything changes it, and moving test values back and forth, or re-saving just because a Verse field was added, gets mixed into unrelated changes. Split child entities into separate files and change test values outside the level.

## Anti-patterns
- Using the traversal order of children as an implicit Index.
- Having every waypoint component teleport everybody.
- Using array @editable such as `[]string` for settings you automate with MCP / Python (as of v43.00, `[]entity` is the only array type confirmed writable through MCP; writing `[]string` is unverified).
- Using `FindDescendantComponents` meaning "children only" and also picking up components on your own entity.

## Related
- [EditableDesign](EditableDesign.md)
- [GameLoopStepPattern](GameLoopStepPattern.md)
- [SingleSourceOfTruth](SingleSourceOfTruth.md)
- [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)
