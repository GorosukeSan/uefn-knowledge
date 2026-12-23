# item_component.OnBeginSimulation

> 要約: アイテムがシーンに入ったときの処理。インベントリ付き entity の子として AddEntities しても、そのインベントリには入らない。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
OnBeginSimulation<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 挙動のまとめ
- インベントリ付き entity の子として足しても、自動ではインベントリに入らない（確認済み（v44.00 実機）: 2 方向）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `インベントリ付き entity の子としてアイテム entity を AddEntities` → `childOfInventoryEntity: parentInv=none invItems=0`
- 片側だけ確認（v44.00 実機）: `別の観察手段と対照: AddEntities した後を FindItems / CanRemoveItem / Equip / 親 entity で確認し、PickUp[Inv] で入れた場合と並べる` → `AddEntities child: parentInv=none getItems=0 findItems=0 canRemove=error equip=error childOfInvEntity=true | control PickUp[Inv]=ok: parentInv=Inv getItems=1 findItems=1 canRemove=ok`
- 片側だけ確認（v44.00 実機）: `別の作る順: 先に子を付けた entity に後から inventory_component を足す。入れ子のインベントリ entity の子にしたとき` → `child first, inventory added later: parentInv=none getItems=0 findItems=0 | child of a sub-inventory entity: parentInv=none sub.getItems=0 inv.findItems=1`
- 片側だけ確認（v44.00 実機）: `インベントリの無い場所でシーンに入った item の GetParentInventory と Equip` → `itemInSceneWithoutInventory parent=none equip=error`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onbeginsimulation_example := class(item_component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("item ready")
```
