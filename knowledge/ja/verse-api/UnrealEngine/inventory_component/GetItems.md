# inventory_component.GetItems

> 要約: インベントリのアイテム（entity）の配列。直下だけで、入れ子のインベントリの中は含まない（FindItems は含む）。型を渡すとその item_component の型で絞る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
# Returns a list of items within this inventory only.
GetItems<native><final><public>()<reads>:[]entity

# Returns a list of items (of a specific type) within this inventory only.
GetItems<native><final><public>(Type:castable_subtype(item_component))<reads>:[]entity
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない

## 挙動のまとめ
- `<reads>`。

## 実機での挙動
- 片側だけ確認のまま: 型を渡したときの絞り込み（item_component 以外の型で件数が変わるか）
- 片側だけ確認（v44.00 実機）: `別の数と観察手段: 直下に 2 つ + 入れ子の Sub を持つ Inv（Sub の中に 1 つ）で GetItems / 型付き GetItems / FindItems の数。入れ子の中のアイテムを Inv.RemoveItem で外した後も` → `Inv>[A,B,Sub] Sub>[C]: get(Inv)=3 getTyped(Inv)=3 get(Sub)=1 find(Inv)=4 | Inv.RemoveItem(C, a nested item)=ok: get(Inv)=3 get(Sub)=0 find(Inv)=3`
- 片側だけ確認（v44.00 実機）: `往復: Sub の中のアイテムを Sub から外して Inv の直下へ移し、GetItems / FindItems の数がどう動くか` → `C inside Sub: get(Inv)=1 get(Sub)=1 find(Inv)=2 | moved C: Sub.RemoveItem=ok Inv.AddItem=ok: get(Inv)=2 get(Sub)=0 find(Inv)=2 parentInvOfC=Inv`
- 片側だけ確認（v44.00 実機）: `item 1 つで GetItems() / GetItems(item_component) / FindItems()` → `all=1 typed=1 find=1`
- 片側だけ確認（v44.00 実機）: `4 つ入れて 1 つ外したあとの GetItems() と GetItems(item_component)` → `afterAdd4Remove1=3 typed=3 invContainsRemoved=f`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

ItemCount(Bag:inventory_component)<reads>:int =
    # このインベントリの直下にあるアイテム
    Bag.GetItems().Length
```
