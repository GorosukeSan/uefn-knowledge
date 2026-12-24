# quest_category

> 要約: クエスト画面で、クエストをまとめる見出しです。「デイリー」「ストーリー」のように分けられます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Progression`

## 使い方
継承したクラスを作って、[has_quest_presentation](../has_quest_presentation/README.md)の`Categories`に入れます。次の例は、デイリーを先に、ストーリーを後に並べます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

island_category := class(quest_category){}

DailyName<localizes>:message = "デイリー"
StoryName<localizes>:message = "ストーリー"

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

同じ見出しに入れたいクエストには、同じ値を渡します。クエストごとに新しく作ると、名前が同じでも別の値になり、同じ見出しにまとまりません。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `SortOrder` | `rational` | 並び順。小さいほうが先 |
| `Parent` | `?quest_category` | 上の見出し。`false`ならいちばん上 |

## 関連
- [has_quest_presentation](../has_quest_presentation/README.md)
