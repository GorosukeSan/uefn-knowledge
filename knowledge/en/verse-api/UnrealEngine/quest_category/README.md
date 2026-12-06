# quest_category

> Summary: A category to represent a set of quests, usually for UI purposes.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Progression`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# A category to represent a set of quests, usually for UI purposes.
quest_category<native><public> := class<abstract><unique><castable>(has_icon, has_description):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SortOrder` | `SortOrder<native><public>:rational` | Relative ordering among categories; lower values sort first. |
| `Parent` | `Parent<native><public>:?quest_category = external {}` | The category this one is nested under; `false` is a top-level category. |
