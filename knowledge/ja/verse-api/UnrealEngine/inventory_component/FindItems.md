# inventory_component.FindItems

> 要約: インベントリのアイテムを探す（型なしは generator、型を渡すと配列）。入れ子のインベントリの中も探す（GetItems は直下だけ）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 2930}
# Returns a list of all items within this inventory and its descendant inventories.
FindItems<native><final><public>()<reads>:generator(entity)

# Returns a list of all items (of a specific type) within this inventory and its descendant inventories.
FindItems<native><final><public>(Type:castable_subtype(item_component))<reads>:[]entity
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない
- `@available {MinUploadedAtFNVersion := 2930}`（v29.30 以降にアップロードしたプロジェクトで使える）

## 挙動のまとめ
- `<reads>`。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Inv > Sub > Item の入れ子で、Inv の FindItems() / FindItems(item_component) / GetItems()` → `findGenerator=2 findTyped=2 getItems=1 subGetItems=1`
- 片側だけ確認（v44.00 実機）: `別の入れ子の深さ: 3 段（Inv > Sub1 > Sub2 とそれぞれの直下のアイテム）で FindItems（generator / 型付き）、GetItems、FindInventories の数` → `3 levels, Inv>[Sub1,X] Sub1>[Sub2,Y] Sub2>[Z]: find(Inv)=5 findTyped(Inv)=5 get(Inv)=2 get(Sub1)=2 get(Sub2)=1 find(Sub1)=3 findInventories(Inv)=2`
- 片側だけ確認（v44.00 実機）: `別の作る順と往復: 葉から先に入れて下から積む。そのあと Sub1 を Inv から外して、Inv の FindItems と Sub1 の FindItems の数の変わり方` → `built bottom-up: find(Inv)=2 get(Inv)=2 find(Sub1)=0 | Inv.RemoveItem(Sub1)=ok: find(Inv)=1 get(Inv)=1 find(Sub1)=0`
- 片側だけ確認（v44.00 実機）: `Inv > Sub > Item で FindItems（入れ子のインベントリ自身もアイテムとして数えるか）` → `invFind=2 invGet=1 subGet=1 subFind=1`

## 注意点
- Inv > Sub > Item の入れ子では、FindItems は 2 件、GetItems は 1 件を返す。

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

CountAll(Bag:inventory_component)<transacts>:int =
    # 子孫のインベントリの中も含めて数える
    var Count:int = 0
    for (Item : Bag.FindItems()):
        set Count += 1
    Count
```
