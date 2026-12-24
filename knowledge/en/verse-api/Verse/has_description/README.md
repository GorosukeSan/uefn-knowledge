# has_description

> Summary: The interface for things that have a name and a description. It lets one function show the name of an item, a quest reward or anything else that has it.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Presentation`

## When to use it
Give this type to the argument of a function that reads names, and you can pass any of these.

- [description_component](../description_component/README.md) on an `entity`
- [entitlement](../../UnrealEngine/entitlement/README.md) and [offer](../../UnrealEngine/offer/README.md) for purchases
- [quest_reward](../../UnrealEngine/quest_reward/README.md), [quest_category](../../UnrealEngine/quest_category/README.md) and [has_quest_presentation](../../UnrealEngine/has_quest_presentation/README.md) for quests

To name an `entity`, adding a `description_component` is enough. Inherit from this in your own class when data that is not an `entity` should appear in the same list.

## How to use it
(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Fortnite.com/UI }
using { /Verse.org/Presentation }

# Builds a widget with the name on top and the short description below
MakeCaption<public>(Source:has_description):widget =
    stack_box:
        Orientation := orientation.Vertical
        Slots := array:
            stack_box_slot{Widget := text_block{DefaultText := Source.Name}}
            stack_box_slot{Widget := text_block{DefaultText := Source.ShortDescription}}
```

For an item, get the component with `if (Details := Item.GetComponent[description_component])` and call `MakeCaption(Details)`. For a reward, call `MakeCaption(Reward)`.

Changing `Name` with `set` later does not change the text on screen. Call `SetText` on the `text_block` to update it.

When your own class inherits from this, give all three a value. If one is missing, creating the object is error 3600. Write it the same way as the [entitlement sample](../../UnrealEngine/entitlement/README.md).

## Declaration
```verse
# Interface that provides descriptive names or text.
has_description<native><public> := interface:
    @editable
    # The display name of this entity.
    var Name<public>:message

    @editable
    # The full description of this entity.
    var Description<public>:message

    @editable
    # A shortened description of this entity.
    var ShortDescription<public>:message
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Name` `@editable` | `message` | Name to show. |
| `Description` `@editable` | `message` | Full description. |
| `ShortDescription` `@editable` | `message` | Short description, for lists and similar. |

## Related
- [has_icon](../has_icon/README.md)
