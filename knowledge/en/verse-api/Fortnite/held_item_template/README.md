# held_item_template

> Summary: The base prefab for your own held items. Picking up, holding, appearance and item data are ready from the start.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Armory`

## When to use it
Use it for tools that do not shoot, such as keys, flags or potions. Besides making a prefab in the editor, you can write `class<concrete>(held_item_template){}` in Verse alone. For a gun, choose a weapon template such as `pistol_template`.

To give it out, find the player's weapon hotbar and call `AddItem`.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

torch := class<concrete>(held_item_template){}

# Gives a torch to whoever presses the button
torch_stand_device := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        for (Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            Added := Hotbar.AddItem(torch{})
            if (Added.GetError[]):
                Print("No free slot")
```

## Behavior and notes
Placed in the scene, it can be picked up as it is. It starts with eight components, including pickup, pose, mesh and item (v44.00). None of them is for abilities, so add effects yourself, as in the example on the [fort_item_ability_component](../fort_item_ability_component/README.md) page.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4230}
# The entity prefab for a creator customizable held item
held_item_template<public> := class<concrete>(entity):
```

- `@available {MinUploadedAtFNVersion := 4230}` (usable in projects uploaded with v42.30 or later)

## Related
- [fort_inventory_weapon_hotbar_component](../fort_inventory_weapon_hotbar_component/README.md)
- [Making your own items](../../../uefn/04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)
