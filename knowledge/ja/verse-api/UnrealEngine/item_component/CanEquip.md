# item_component.CanEquip

> 要約: Equip できるかだけを調べる（装備しない）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
(Item:item_component).CanEquip<native><public>()<transacts>:result(false, []equip_item_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `item_component` の値に対して `X.CanEquip(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `インベントリの外 / 中 / 装備済みで CanEquip` → `outside=error inInventory=ok alreadyEquipped=ok isEquipped=true`
- 片側だけ確認（v44.00 実機）: `実際の Equip と比べる: 装備済みのアイテムで CanEquip が成功しても、本物の Equip をもう一度呼んだ結果はどうか（装備数も）` → `not equipped: can=ok | Equip#1=ok then can=ok | Equip#2 (already equipped)=ok isEquipped=true equippedItems=1`
- 片側だけ確認（v44.00 実機）: `別の状態: 装備→解除した後、インベントリから外した後（外にある状態に戻るか）、別のインベントリへ移した後の CanEquip` → `Equip->Unequip: can=ok | RemoveItem from Inv: can=error | in 2nd inventory: can=ok Equip=ok equippedIn1=0 equippedIn2=1`
- 片側だけ確認（v44.00 実機）: `RemoveItem で外に出した item の CanEquip（エラーの数）` → `afterRemove canEquip=error(1)`

## 注意点
- すでに装備済みのアイテムでも CanEquip は成功する。

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

CanWear(Item:item_component)<transacts>:logic =
    R := Item.CanEquip()
    if (R.GetError[]):
        false
    else:
        true
```
