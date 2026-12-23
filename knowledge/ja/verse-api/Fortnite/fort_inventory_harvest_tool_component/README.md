# fort_inventory_harvest_tool_component

> 要約: UEFN における Fortnite の収穫ツール用インベントリ。`fort_inventory_component` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
# `fort_inventory_harvest_tool_component` is the UEFN inventory for the Fortnite harvest tool.
fort_inventory_harvest_tool_component<native><public> := class<final>(fort_inventory_component):
```

## 挙動のまとめ
- `class<final>(fort_inventory_component)`。プレイヤーの持ち物にあるものは player の子孫から `FindDescendantComponents` で探す。
- プレイヤーの根のインベントリ（種類の付かない inventory_component）の直下に、fort インベントリが 9 つ並ぶ（GetInventories は 9）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `収集ツールの枠のアイテム（つるはし）を Equip / IsEquipped` → `pickaxeEquip=ok isEquipped=t hasPickup=f inScene=t`
