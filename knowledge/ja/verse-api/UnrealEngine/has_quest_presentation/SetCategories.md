# has_quest_presentation.SetCategories

> 要約: `Categories` を設定し、クエスト UI のこのクエストを更新する。値が変わらない場合は何もしない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Sets `Categories` and refreshes this quest in the quest UI; an unchanged write does nothing.
SetCategories<final><native_callable><public>(InCategories:[]quest_category)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `has_quest_presentation を実装した quest: SetShowNotification・SetAllowFavorite・SetCategories → 読み返し → 元に戻す` → `000 -> 112 -> 000 (notify,favorite,categories)`

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Categorize(Q:has_quest_presentation, Categories:[]quest_category)<transacts>:void =
    Q.SetCategories(Categories)
```
