# inventory_component.GetEquippedItems

> 要約: 装備中のアイテム（entity）の配列。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
GetEquippedItems<final><native><public>():[]entity
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Equip の前後と Unequip 後の GetEquippedItems` → `before=0 afterEquip=1 isItem=true afterUnequip=0`
- 片側だけ確認（v44.00 実機）: `同じインベントリで 2 つの item を続けて Equip（1 つ目が外れるか、両方装備か）` → `equip1=ok equip2=ok equippedCount=2 firstStill=t events: add=2 remove=0 equip=2 unequip=0 changeInv=1(none->Inv) changeEq=1(t)`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Report(Bag:inventory_component):void =
    Equipped := Bag.GetEquippedItems()
    Print("equipped: {Equipped.Length}")
```
