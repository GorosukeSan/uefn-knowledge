# quest_category

> Summary: A heading that groups quests in the quest UI, such as "Daily" or "Story".
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Progression`

## How to use it
Make a derived class and put it in `Categories` of [has_quest_presentation](../has_quest_presentation/README.md). This puts daily quests before story quests.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

island_category := class(quest_category){}

DailyName<localizes>:message = "Daily"
StoryName<localizes>:message = "Story"

MakeCategories(DailyIcon:texture, StoryIcon:texture):tuple(quest_category, quest_category) =
    Daily := island_category:
        Name := DailyName
        Description := DailyName
        ShortDescription := DailyName
        Icon := DailyIcon
        SortOrder := 1
    Story := island_category:
        Name := StoryName
        Description := StoryName
        ShortDescription := StoryName
        Icon := StoryIcon
        SortOrder := 2
    (Daily, Story)
```

Give the same value to every quest that belongs together. If you create a new one for each quest, they are different values even with the same name and are not grouped together.

## Declaration
```verse
# A category to represent a set of quests, usually for UI purposes.
quest_category<native><public> := class<abstract><unique><castable>(has_icon, has_description):
    # Relative ordering among categories; lower values sort first.
    SortOrder<native><public>:rational

    # The category this one is nested under; `false` is a top-level category.
    Parent<native><public>:?quest_category = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `SortOrder` | `rational` | Order. Smaller comes first |
| `Parent` | `?quest_category` | The heading above. `false` for the top level |

## Related
- [has_quest_presentation](../has_quest_presentation/README.md)
