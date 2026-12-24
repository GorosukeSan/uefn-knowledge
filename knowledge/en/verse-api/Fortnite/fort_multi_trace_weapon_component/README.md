# fort_multi_trace_weapon_component

> Summary: The component of guns that fire many bullets at once, like shotguns. The number of bullets is the one setting it adds.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Armory`

## When to use it
Get it to change the number of pellets. It is on `shotgun_template`, and all other settings, such as damage and magazine, are those of the base [fort_trace_weapon_component](../fort_trace_weapon_component/README.md).

(type-checked, v44.10)
```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Gives a heavy single-slug shotgun to whoever presses the button
slug_shotgun_device := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        for (Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            Added := Hotbar.AddItem(MakeSlugShotgun())
            if (Added.GetError[]):
                Print("No free slot")

    MakeSlugShotgun():entity =
        Shotgun := shotgun_template{}
        if (Weapon := Shotgun.GetComponent[fort_multi_trace_weapon_component]):
            Weapon.SetBulletsPerShot(1)
            Weapon.SetDamage(90.0)
            Weapon.SetIdleSpreadMultiplier(0.0)
        Shotgun
```

`Damage` is per bullet, so more bullets also raise the total. Change both together to keep the balance.

## Behavior and notes
`BulletsPerShot` on `shotgun_template` started at 12. The range is 1 to 20: passing 0 or a negative value gave 1, and 50 gave 20 (v44.00).

Pistols and assault rifles do not have it, so `GetComponent` fails there. To handle any gun, look for the base type.

## Declaration
```verse
# The multi trace specific subtype of trace_weapon_component which adds multiple traces per shot properties
fort_multi_trace_weapon_component<native><public> := class<final_super><internal>(fort_trace_weapon_component):
    @editable_number(int) {MinValue := option {1}; MaxValue := option {20}}
    # The number of bullets to fire per shot
    var<private> BulletsPerShot<native><public>:int = external {}

    SetBulletsPerShot<native><public>(Val:int):void
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `BulletsPerShot` | `int` | Bullets fired per shot, 1 to 20. |

## Functions
| Function | Description |
| --- | --- |
| `SetBulletsPerShot` | Changes the number of bullets per shot. |
