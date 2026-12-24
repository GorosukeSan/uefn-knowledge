# cosmetic

> 要約: アウトフィットなど、キャラクターの見た目を変えるアイテム1つを表すクラスです。名前、説明、アイコンもここから読めます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics`

## 使いどころ
着せ替えの画面を作るときに、並べる物の型として使います。アウトフィットを自分で作るときは、この型ではなく`fort_outfit_cosmetic`を継承します（[自作の見た目をプレイヤーに着せる](../../../uefn/03_UI_Presentation/CustomOutfitCosmetics.md)）。

## 使い方
次の例は、着せ替え画面の1行分を作ります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Characters/Cosmetics }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }

MakeRow(Item:cosmetic):stack_box =
    Label := text_block{DefaultText := Item.GetName(), DefaultTextColor := NamedColors.White}
    Row := stack_box{Orientation := orientation.Horizontal}
    if (Picture := Item.GetIcon()?):
        Image := texture_block:
            DefaultImage := Picture
            DefaultDesiredSize := vector2{X := 96.0, Y := 96.0}
        Row.AddWidget(stack_box_slot{Widget := Image})
    Row.AddWidget(stack_box_slot{Widget := Label})
    Row
```

名前や絵を画面側に書かずに済むので、アウトフィットを足しても画面のコードはそのままです。

## 動きと注意点
名前や説明は、`Styles`の`DefaultCosmeticStyle`に入れたprefabから読みます。`Styles`が空だと、名前も説明も空の文字になり、アイコンは`false`です（v44.00）。一覧に空の行が出たら、まず`Styles`を確かめます。

画面の作りだけ先に試すなら、用意済みの`creative_mannequin_outfit{}`を渡します。v44.00では名前が`UEFN Mannequin`、説明が`The default mannequin outfit.`で、アイコンもありました。

## 宣言
```verse
cosmetic<native><public> := class<abstract><unique><castable>:
    @available {MinUploadedAtFNVersion := 4400}
    @editable
    # The prefab that presents this cosmetic in each style. The DefaultCosmeticStyle prefab's description_component and icon_component are the cosmetic's display data.
    Styles<native><public>:[cosmetic_style]castable_concrete_subtype(cosmetic_prefab) = external {}

    # Display name, read from the default style's prefab.
    GetName<native><public>()<reads>:message

    # Full description, read from the default style's prefab.
    GetDescription<native><public>()<reads>:message

    # Short description, read from the default style's prefab.
    GetShortDescription<native><public>()<reads>:message

    # Icon, if the default style's prefab has one.
    GetIcon<native><public>()<reads>:?texture
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Styles` | `[cosmetic_style]castable_concrete_subtype(cosmetic_prefab)` | スタイルごとの、見た目のprefab |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetName` | 表示名を返す |
| `GetShortDescription` | 短い説明を返す |
| `GetDescription` | 詳しい説明を返す |
| `GetIcon` | アイコンを返す。無ければ`false` |

## 関連
- [cosmetic_loadout_component](../cosmetic_loadout_component/README.md)
- [cosmetic_prefab](../cosmetic_prefab/README.md)
- [cosmetic_style](../cosmetic_style/README.md)
