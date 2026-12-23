# fort_inventory_component

> 要約: Fortnite のインベントリに共通する基底クラス。適切な既定の UI と挙動を持つ。`inventory_component` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
# `fort_inventory_component` is a shared class for all Fortnite inventories, with appropriate default UI and behavior. The HUD when using the BR Style Inventory Configuration will only be shown when using the default configuration. If new inventories are added you will need to create your own custom HUD using Verse UI.
fort_inventory_component<native><public> := class<epic_internal>(inventory_component):
    # Returns the total number of slots in this inventory.
    GetMaxSlots<native><public>()<decides><reads>:int
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetMaxSlots](GetMaxSlots.md) | Returns the total number of slots in this inventory. |

## 挙動のまとめ
- プレイヤーの子孫に 9 つ（武器・建築・収集・罠・素材・弾薬・通貨と、種類の付かない fort 2 つ）。その上に種類の付かない普通の inventory_component がある。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーの子孫の fort_inventory_component の種類・GetMaxSlots・アイテム数・装備数・付いている entity` → ` other(slots=30,items=1,equipped=0,onPlayer=f) build(slots=4,items=4,equipped=0,onPlayer=f) harvest(slots=1,items=1,equipped=1,onPlayer=f) weapon(slots=5,items=0,equipped=0,onPlayer=f) currencies(slots=fail,items=0,equipped=0,onPlayer=f) resources(slots=fail,items=0,equipped=0,onPlayer=f) ammo(slots=fail,items=0,equipped=0,onPlayer=f) other(slots=fail,items=0,equipped=0,onPlayer=f) trap(slots=fail,items=0,equipped=0,onPlayer=f)`
- 片側だけ確認（v44.00 実機）: `プレイヤーの子孫の inventory_component の種類ごとに、入れ子のインベントリの数とアイテム数` → ` plain:subInv=9,items=0 fort(other):subInv=0,items=1 build:subInv=0,items=4 harvest:subInv=0,items=1 weapon:subInv=0,items=0 currencies:subInv=0,items=0 resources:subInv=0,items=0 ammo:subInv=0,items=0 fort(other):subInv=0,items=0 trap:subInv=0,items=0`
- 片側だけ確認（v44.00 実機）: `30 枠の fort インベントリ（種類の付かないもの）にアサルトライフルを AddItemDistribute → どこに入ったか` → `rootDistribute=error landedIn=none`
- 片側だけ確認（v44.00 実機）: `同じく held_item_template を AddItemDistribute → どこに入ったか` → `heldDistribute=error landedIn=none`
- 片側だけ確認（v44.00 実機）: `建築のホットバー（4 枠・4 個入り）にアサルトライフルを AddItem` → `weaponIntoBuildHotbar=error where=none buildItems=4`

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
