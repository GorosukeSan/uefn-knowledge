# description_component
> Summary: Gives an entity a name and descriptions. They are used as the display name of an item and the text of a cosmetic.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Presentation`

## When to use it
Attach this before building your own way of showing names. Standard items have it as well, so the same code reads the names of standard and custom items. For the picture, use [icon_component](../icon_component/README.md).

The name and descriptions are `message` values. Enter them in the Details panel of the editor or `set` them from Verse.

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/Presentation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

UnknownText<localizes>:message = "Unnamed"
RenamedText<localizes>(Owner:agent):message = "{Owner}'s sword"

# Returns a name for a text_block or similar
ItemName(Item:entity)<reads>:message =
    if (Details := Item.GetComponent[description_component]):
        Details.Name
    else:
        UnknownText

# Puts the name of the finder on the item
RenameFor(Item:entity, Owner:agent):void =
    if (Details := Item.GetComponent[description_component]):
        set Details.Name = RenamedText(Owner)
```

`ItemName` returns a fallback text, so an entity without a name does not break the display.

## Behavior and notes
Writing `var Name<override>:message = Constant` in a derived class per item gave an error in the UEFN build (v43.10). To decide the name in a derived class, `set Name = …` in `OnAddedToScene` after `(super:)OnAddedToScene()` ([reason and example](../../../uefn/01_VerseLanguage/InheritanceAndOverride.md), section 7).

You can still read the values of a removed component, but `GetComponent` no longer finds it (v44.00).

## Declaration
```verse
# Component that holds the details for an entity, such as name and description.
description_component<native><public> := class<final_super>(component, has_description):
    var Name<override>:message = external {}

    var Description<override>:message = external {}

    var ShortDescription<override>:message = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Name` | `message` | Display name. |
| `Description` | `message` | Full description. |
| `ShortDescription` | `message` | Short description. |

## Functions
| Function | Description |
| --- | --- |
| `OnBeginSimulation`, `OnEndSimulation` | Handle the start and end of the component. |
