# has_quest_presentation

> 要約: クエストの表示設定を制御するためにクエストに実装するインターフェース。通知表示、お気に入りの可否、カテゴリを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Progression`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Implement on a quest to control presentation settings.
has_quest_presentation<native><public> := interface(has_icon, has_description):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ShowNotification` | `var<private> ShowNotification<native><public>:logic` | Whether notifications play for this quest. Write it with `SetShowNotification`. |
| `AllowFavorite` | `var<private> AllowFavorite<native><public>:logic` | Whether players may favorite this quest. Write it with `SetAllowFavorite`. |
| `Categories` | `var<private> Categories<native><public>:[]quest_category` | The categories this quest is grouped under; an empty array leaves it uncategorized. Write it with `SetCategories`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetShowNotification](SetShowNotification.md) | Sets `ShowNotification` and refreshes this quest in the quest UI; an unchanged write does nothing. |
| [SetAllowFavorite](SetAllowFavorite.md) | Sets `AllowFavorite` and refreshes this quest in the quest UI; an unchanged write does nothing. |
| [SetCategories](SetCategories.md) | Sets `Categories` and refreshes this quest in the quest UI; an unchanged write does nothing. |
