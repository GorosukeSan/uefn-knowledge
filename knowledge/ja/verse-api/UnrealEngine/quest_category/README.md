# quest_category

> 要約: クエストの集合を表すカテゴリ（主に UI 用）。`has_icon`・`has_description` を継承し、並び順 `SortOrder` と親 `Parent` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# A category to represent a set of quests, usually for UI purposes.
quest_category<native><public> := class<abstract><unique><castable>(has_icon, has_description):
    # Relative ordering among categories; lower values sort first.
    SortOrder<native><public>:rational

    # The category this one is nested under; `false` is a top-level category.
    Parent<native><public>:?quest_category = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SortOrder` | `SortOrder<native><public>:rational` | カテゴリ間の相対的な並び順。値が小さいほど先に並ぶ。 |
| `Parent` | `Parent<native><public>:?quest_category = external {}` | このカテゴリの親カテゴリ。`false` なら最上位のカテゴリ。 |
