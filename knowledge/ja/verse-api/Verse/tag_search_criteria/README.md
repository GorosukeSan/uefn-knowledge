# tag_search_criteria

> 要約: 古い tag API の詳しい検索条件（Required / Preferred / Exclusion と SortType）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation/Tags`

## 宣言
```verse
@deprecated {Message := "`tag_search_criteria` is part of the old tag API. Use `FindCreativeObjectsWithTag` with a `tag` type instead."}
# Advanced tag search criteria
tag_search_criteria<native><public> := class:
    # Tags required to be on the object.
    RequiredTags<native><public>:[]tag = external {}

    # Tags that are used if no required tags are specified. These are treated as if any of them will do.
    PreferredTags<native><public>:[]tag = external {}

    # Tags that may NOT be on the object. All items with these tags are excluded from the search.
    ExclusionTags<native><public>:[]tag = external {}

    # Flag to request sorting the results by tag.
    SortType<native><public>:tag_search_sort_type = external {}
```

- `@deprecated {Message := "`tag_search_criteria` is part of the old tag API. Use `FindCreativeObjectsWithTag` with a `tag` type instead."}`: 非推奨

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `RequiredTags` | `RequiredTags<native><public>:[]tag = external {}` | Tags required to be on the object. |
| `PreferredTags` | `PreferredTags<native><public>:[]tag = external {}` | Tags that are used if no required tags are specified. These are treated as if any of them will do. |
| `ExclusionTags` | `ExclusionTags<native><public>:[]tag = external {}` | Tags that may NOT be on the object. All items with these tags are excluded from the search. |
| `SortType` | `SortType<native><public>:tag_search_sort_type = external {}` | Flag to request sorting the results by tag. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `tag_search_criteria{} の既定値` → `required=0 preferred=0 exclusion=0 sorted=true`
