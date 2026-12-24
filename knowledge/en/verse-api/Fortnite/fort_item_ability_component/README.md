# fort_item_ability_component
> Summary: Gives abilities ([ability](../../UnrealEngine/ability/README.md)) to an item held in the hand.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Use it when an ability such as "swing to slash" or "run faster while holding this" should belong to the item and not to the character. Add abilities of the item with `AddItemAbility` and abilities for being equipped with `AddItemEquippedAbility`.

The standard `held_item_template`, `pistol_template` and assault rifle do not have it (v44.00). Attach it to the item entity yourself.

## How to use it
(type-checked, v44.10)
```verse
using { /Fortnite.com/Abilities }
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Call this once, right after creating the item
GiveSkill(Item:entity, Skill:ability(ability_context, ability_effect)):void =
    Abilities := fort_item_ability_component{Entity := Item}
    Abilities.AddItemAbility(Skill)
    Item.AddComponents(array{Abilities})
```

You can pass a class derived directly from [ability](../../UnrealEngine/ability/README.md) as `ability(ability_context, ability_effect)` ([ability effects](../../../uefn/02_SceneGraphDesign/AbilityEffects.md)). A [fort_template_ability](../fort_template_ability/README.md) does not match the type and gives a compile error (V3509).

### An effect only while held
An ability passed to `AddItemAbility` did not start just because the item was equipped (v44.10). For an effect that lasts while the item is held, it is simpler to skip this component and call `Use` and `Cancel` of a `fort_template_ability` as the item is equipped and unequipped.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Abilities }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Abilities }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Makes the holder faster while the item is in hand (put it on the same entity as item_component)
swift_item_component<public> := class<final_super>(component):
    # Speed multiplier
    @editable
    SpeedScale:float = 1.5

    var Active:?fort_template_ability_effect = false
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Item := Entity.GetComponent[item_component]):
            set Subscriptions = array{Item.ChangeEquippedEvent.Subscribe(OnEquippedChanged)}
            if (Item.IsEquipped[]):
                Start()

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        Stop()
        (super:)OnEndSimulation()

    OnEquippedChanged(Change:change_equipped_result):void =
        Stop()
        if (Change.IsItemEquipped?):
            Start()

    Start():void =
        for:
            Owner : Entity.FindAncestorEntities(agent)
            Body := Owner.GetFortCharacter[].GetEntity[]
        do:
            Faster := fort_ability_attribute_modifier_span:
                AttributeModifiers := array:
                    fort_attribute_modifier:
                        Attribute := fort_ability_attribute.Speed
                        Modifier := fort_ability_attribute_modifier.Multiply
                        Value := SpeedScale
                ApplyToInstigator := true
                BeginTime := 0.0
                EndTime := 100000.0
            Ability := fort_template_ability{}
            set Ability.AbilityElements = array{Faster}
            Context := ability_context{}
            set Context.Instigator = option{Body}
            set Active = Ability.Use(Body, Context)

    Stop():void =
        if (Effect := Active?):
            if (Effect.AbilityComponent.Cancel[ability_ended{}]) {}
            # Clean up the finished effect entity
            Effect.RemoveFromParent()
        set Active = false
```

The easiest way is to put it on the item's prefab. For an item made only in Verse, add it before handing the item over with `Item.AddComponents(array{swift_item_component{Entity := Item}})`. Putting the item away, dropping it or passing it to someone else all signal `ChangeEquippedEvent`, and the speed goes back to normal there.

## Behavior and notes
- Adding the same ability twice puts it in the list twice (v44.00). If you add it on every pickup the list keeps growing, so add it once, when the item is created.
- `Equipped` tells whether the item is equipped now. It became `true` when equipped and `false` when unequipped (v44.00).
- The v44.10 digest has no function to remove an ability you added.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_item_ability_component<native><public> := class<final><final_super>(component):
    @editable {}
    var<private> ItemAbilities<native><public>:[]?ability(ability_context, ability_effect) = external {}

    AddItemAbility<native><public>(InAbility:ability(ability_context, ability_effect))<transacts>:void

    @editable {}
    var<private> ItemEquippedAbilities<native><public>:[]?ability(ability_context, ability_effect) = external {}

    AddItemEquippedAbility<native><public>(InAbility:ability(ability_context, ability_effect))<transacts>:void

    var<private> ComponentData<native><public>:fort_item_ability_component_data = external {}

    var<private> Equipped<native><public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ItemAbilities` | `[]?ability(ability_context, ability_effect)` | Abilities of the item. |
| `ItemEquippedAbilities` | `[]?ability(ability_context, ability_effect)` | Abilities for being equipped. |
| `ComponentData` | `fort_item_ability_component_data` | Internal data of the component. |
| `Equipped` | `logic` | `true` while the item is equipped. |

## Functions
| Function | Description |
| --- | --- |
| `AddItemAbility` | Adds an ability to the item. |
| `AddItemEquippedAbility` | Adds an ability for being equipped. |
