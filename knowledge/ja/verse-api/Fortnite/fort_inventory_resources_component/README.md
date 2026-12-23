# fort_inventory_resources_component

> 要約: Fortnite の資材（リソース）のインベントリ。`fort_inventory_component` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
# `fort_inventory_resources_component` is the inventory for Fortnite resources.
fort_inventory_resources_component<native><public> := class<final>(fort_inventory_component):
```

## 挙動のまとめ
- `class<final>(fort_inventory_component)`。プレイヤーの持ち物にあるものは player の子孫から `FindDescendantComponents` で探す。
- プレイヤーの根のインベントリ（種類の付かない inventory_component）の直下に、fort インベントリが 9 つ並ぶ（GetInventories は 9）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `素材の枠にアサルトライフルを AddItem` → `weaponIntoResources=error items=0 onPlayerEntity=f`
