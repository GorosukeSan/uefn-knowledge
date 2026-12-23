# held_item_template

> Summary: The entity prefab for a creator customizable held item
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Armory`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4230}
# The entity prefab for a creator customizable held item
held_item_template<public> := class<concrete>(entity):
```

- `@available {MinUploadedAtFNVersion := 4230}` (usable in projects uploaded with v42.30 or later)

## Behavior in the editor
- v44.00: `Components and child entities attached just by creating held_item_template{}` → `kinds=[pickup,pose,other,mesh,other,other,other,item] descendants=0 hasItem=t`
- v44.00: `Check the components of held_item_template{} by type with GetComponent` → `twoInstancesDistinct=t pose=t pickup=t ability=f mesh=t transform=f`
- v44.00: `State when held_item_template is placed in the scene as is (becomes something that can be picked up)` → `inWorld parentInv=none pos=(L=400.000000,U=0.000000,F=0.000000) pickupEnabled=t`
