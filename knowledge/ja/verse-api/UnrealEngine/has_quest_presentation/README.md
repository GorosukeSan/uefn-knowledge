# has_quest_presentation

> 要約: クエストの表示設定を制御するためにクエストに実装するインターフェース。通知表示、お気に入りの可否、カテゴリを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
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

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ShowNotification` | `var<private> ShowNotification<native><public>:logic` | この quest の通知を再生するかどうか。`SetShowNotification` で書き換える。 |
| `AllowFavorite` | `var<private> AllowFavorite<native><public>:logic` | プレイヤーがこの quest をお気に入りにできるかどうか。`SetAllowFavorite` で書き換える。 |
| `Categories` | `var<private> Categories<native><public>:[]quest_category` | この quest が属するカテゴリ。空の配列なら未分類になる。`SetCategories` で書き換える。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetShowNotification](SetShowNotification.md) | `ShowNotification` を設定し、クエスト UI のこのクエストを更新する。値が変わらない場合は何もしない。 |
| [SetAllowFavorite](SetAllowFavorite.md) | `AllowFavorite` を設定し、クエスト UI のこのクエストを更新する。値が変わらない場合は何もしない。 |
| [SetCategories](SetCategories.md) | `Categories` を設定し、クエスト UI のこのクエストを更新する。値が変わらない場合は何もしない。 |
