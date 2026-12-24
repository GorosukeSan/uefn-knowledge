# has_quest_presentation

> Summary: Decides how a quest appears in Fortnite's quest UI.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Progression`

## How to use it
Inherit it together with [basic_quest](../basic_quest/README.md). This makes a quest that shows notifications and cannot be marked as a favorite.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Assets }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

island_quest := class(basic_quest, has_quest_presentation){}

AppleName<localizes>:message = "Apple hunt"
AppleDescription<localizes>:message = "Collect 5 apples"

MakeAppleQuest(Goal:progress_objective, Home:quest_collection, AppleIcon:texture, Categories:[]quest_category):island_quest =
    island_quest:
        Objective := Goal
        Collection := Home
        Name := AppleName
        Description := AppleDescription
        ShortDescription := AppleDescription
        Icon := AppleIcon
        ShowNotification := true
        AllowFavorite := false
        Categories := Categories
```

Pass all seven values, including the name, descriptions and icon. Leaving any of them out gives error 3600. The quest also has to be in a `fort_quest_collection` to appear.

## Behavior and notes
To change a value later, use the functions such as `SetShowNotification` rather than `set`. They also refresh the quest UI. Passing the current value does nothing.

## Declaration
```verse
# Implement on a quest to control presentation settings.
has_quest_presentation<native><public> := interface(has_icon, has_description):
    # Sets `ShowNotification` and refreshes this quest in the quest UI; an unchanged write does nothing.
    SetShowNotification<final><native_callable><public>(InShowNotification:logic)<transacts>:void = external {}

    # Sets `AllowFavorite` and refreshes this quest in the quest UI; an unchanged write does nothing.
    SetAllowFavorite<final><native_callable><public>(InAllowFavorite:logic)<transacts>:void = external {}

    # Sets `Categories` and refreshes this quest in the quest UI; an unchanged write does nothing.
    SetCategories<final><native_callable><public>(InCategories:[]quest_category)<transacts>:void = external {}

    # Whether notifications play for this quest.
    # Write it with `SetShowNotification`.
    var<private> ShowNotification<native><public>:logic

    # Whether players may favorite this quest.
    # Write it with `SetAllowFavorite`.
    var<private> AllowFavorite<native><public>:logic

    # The categories this quest is grouped under; an empty array leaves it uncategorized.
    # Write it with `SetCategories`.
    var<private> Categories<native><public>:[]quest_category
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ShowNotification` | `logic` | Whether to show notifications |
| `AllowFavorite` | `logic` | Whether players can mark it as a favorite |
| `Categories` | `[]quest_category` | The headings it goes under. Empty means none |

## Functions
| Function | Description |
| --- | --- |
| `SetShowNotification` | Changes whether notifications are shown |
| `SetAllowFavorite` | Changes whether it can be a favorite |
| `SetCategories` | Changes its headings |

## Related
- [quest_category](../quest_category/README.md)
- [basic_quest](../basic_quest/README.md)
- [In-island transactions](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
