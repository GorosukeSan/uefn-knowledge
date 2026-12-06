# has_quest_presentation

> Summary: Implement on a quest to control presentation settings.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Progression`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Implement on a quest to control presentation settings.
has_quest_presentation<native><public> := interface(has_icon, has_description):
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
