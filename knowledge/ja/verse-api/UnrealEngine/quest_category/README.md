# quest_category

> 要約: クエストの集合を表すカテゴリ（主に UI 用）。`has_icon`・`has_description` を継承し、並び順 `SortOrder` と親 `Parent` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Progression`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# A category to represent a set of quests, usually for UI purposes.
quest_category<native><public> := class<abstract><unique><castable>(has_icon, has_description):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SortOrder` | `SortOrder<native><public>:rational` | Relative ordering among categories; lower values sort first. |
| `Parent` | `Parent<native><public>:?quest_category = external {}` | The category this one is nested under; `false` is a top-level category. |
