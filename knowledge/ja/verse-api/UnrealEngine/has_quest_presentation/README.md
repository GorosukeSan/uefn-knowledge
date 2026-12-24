# has_quest_presentation

> 要約: クエストを、Fortniteのクエスト画面でどう見せるかを決めるインターフェースです。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Progression`

## 使い方
[basic_quest](../basic_quest/README.md)と一緒に継承します。次の例は、達成の通知を出し、お気に入りには入れられないクエストを作ります。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Assets }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

island_quest := class(basic_quest, has_quest_presentation){}

AppleName<localizes>:message = "りんご集め"
AppleDescription<localizes>:message = "りんごを5個集める"

MakeAppleQuest(Goal:progress_objective, Home:quest_collection, AppleIcon:texture, Categories:[]quest_category):island_quest =
    island_quest:
        Objective := Goal
        Collection := Home
        Name := AppleName
        Description := AppleDescription
        ShortDescription := AppleDescription
        Icon := AppleIcon
        ShowNotification := true
        AllowFavorite := false
        Categories := Categories
```

名前、説明、短い説明、アイコンも含めて、7つの値を全部渡します。どれか1つでも抜けるとエラー3600です。画面に出すには、クエストを`fort_quest_collection`に入れておく必要もあります。

## 動きと注意点
あとから変えるときは、`set`ではなく`SetShowNotification`などの関数を使います。関数で変えると、クエスト画面の表示も新しくなります。今と同じ値を渡したときは何も起こりません。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ShowNotification` | `logic` | 通知を出すか |
| `AllowFavorite` | `logic` | お気に入りに入れられるか |
| `Categories` | `[]quest_category` | どの見出しに入れるか。空ならどこにも入らない |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetShowNotification` | 通知を出すかを変える |
| `SetAllowFavorite` | お気に入りに入れられるかを変える |
| `SetCategories` | 見出しを変える |

## 関連
- [quest_category](../quest_category/README.md)
- [basic_quest](../basic_quest/README.md)
- [島内取引](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
