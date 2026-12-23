# cosmetic.GetIcon

> 要約: Icon, if the default style's prefab has one.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics`

## 宣言
```verse
# Icon, if the default style's prefab has one.
GetIcon<native><public>()<reads>:?texture
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `creative_mannequin_outfit と、Styles が空の自作 cosmetic の GetName・GetDescription・GetShortDescription・GetIcon` → `mannequin styles=1 name=[UEFN Mannequin] desc=[The default mannequin outfit.] short=[The default mannequin outfit.] icon=some | noStyle styles=0 name=[] desc=[] short=[] icon=none | template name=[Masculine Medium Outfit Template]`

## 例
```verse
using { /UnrealEngine.com/Characters/Cosmetics }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

HasIcon(Item:cosmetic)<reads>:logic =
    if (Icon := Item.GetIcon()?):
        true
    else:
        false
```
