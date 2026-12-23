# has_quest_presentation

> Summary: Implement on a quest to control presentation settings.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Progression`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ShowNotification` | `var<private> ShowNotification<native><public>:logic` | Whether notifications play for this quest. Write it with `SetShowNotification`. |
| `AllowFavorite` | `var<private> AllowFavorite<native><public>:logic` | Whether players may favorite this quest. Write it with `SetAllowFavorite`. |
| `Categories` | `var<private> Categories<native><public>:[]quest_category` | The categories this quest is grouped under; an empty array leaves it uncategorized. Write it with `SetCategories`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetShowNotification](SetShowNotification.md) | Sets `ShowNotification` and refreshes this quest in the quest UI; an unchanged write does nothing. |
| [SetAllowFavorite](SetAllowFavorite.md) | Sets `AllowFavorite` and refreshes this quest in the quest UI; an unchanged write does nothing. |
| [SetCategories](SetCategories.md) | Sets `Categories` and refreshes this quest in the quest UI; an unchanged write does nothing. |
