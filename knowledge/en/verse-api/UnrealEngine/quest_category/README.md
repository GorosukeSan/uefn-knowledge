# quest_category

> Summary: A category to represent a set of quests, usually for UI purposes.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Progression`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SortOrder` | `SortOrder<native><public>:rational` | Relative ordering among categories; lower values sort first. |
| `Parent` | `Parent<native><public>:?quest_category = external {}` | The category this one is nested under; `false` is a top-level category. |
