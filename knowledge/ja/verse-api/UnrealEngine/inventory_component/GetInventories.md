# inventory_component.GetInventories

> 要約: このインベントリの中にある（入れ子の）インベントリの一覧。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
# Returns a list of sub-inventories of this inventory only.
GetInventories<native><final><public>()<reads>:[]inventory_component
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない

## 挙動のまとめ
- プレイヤーの根のインベントリでは 9（fort の 9 種類）。
- `<reads>`。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `インベントリ兼アイテムの entity を AddItem → GetInventories` → `addSub=ok inventories=1`
- 片側だけ確認（v44.00 実機）: `item として入れた Sub と、ただの子 entity に付けたインベントリ Child がある Inv で GetInventories / FindInventories` → `getInventories=2 findInventories=2`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

SubCount(Bag:inventory_component)<reads>:int =
    # 直下のインベントリだけ
    Bag.GetInventories().Length
```
