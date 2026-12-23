# item_component.CanUnequip

> 要約: Unequip できるかだけを調べる（外さない）。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
(Item:item_component).CanUnequip<native><public>()<transacts>:result(false, []unequip_item_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `item_component` の値に対して `X.CanUnequip(...)` と呼ぶ

## 実機での挙動
- v44.00: `装備前 / 装備中で CanUnequip` → `notEquipped=ok equipped=ok stillEquipped=true`
- v44.00: `実際の Unequip と比べる: 装備していないときの CanUnequip と本物の Unequip の結果を、装備前・装備中・解除後で並べる` → `not equipped: can=ok real Unequip=ok | equipped: can=ok real Unequip=ok | after unequip: can=ok real Unequip=ok`
- v44.00: `別の状態: インベントリに入れたことのないアイテム、装備したまま RemoveItem で外した後の CanUnequip（本物の Unequip と並べる）` → `never in an inventory: can=error real Unequip=error | equipped then RemoveItem: can=error isEquipped=false`
- v44.00: `外の item / 装備中の CanUnequip（イベントが出ないか）` → `outside=error(1) equipped=ok events: add=1 remove=0 equip=1 unequip=0 changeInv=1(none->Inv) changeEq=1(t)`

## 注意点
- 装備していないアイテムでも CanUnequip は成功する。

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

CanTakeOff(Item:item_component)<transacts>:logic =
    R := Item.CanUnequip()
    if (R.GetError[]):
        false
    else:
        true
```
