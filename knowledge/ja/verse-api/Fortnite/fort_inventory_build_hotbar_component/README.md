# fort_inventory_build_hotbar_component

> 要約: UEFN における Fortnite のビルドツール用インベントリ。`fort_inventory_component` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
# `fort_inventory_build_hotbar_component` is the UEFN inventory for Fortnite build tools.
fort_inventory_build_hotbar_component<native><public> := class<final>(fort_inventory_component):
```

## 挙動のまとめ
- `class<final>(fort_inventory_component)`。プレイヤーの持ち物にあるものは player の子孫から `FindDescendantComponents` で探す。
- GetMaxSlots は 4、建築の道具が 4 つ入っている（確認済み（v44.00 実機）: 2 回のセッションで同じ）。
- プレイヤーの根のインベントリ（種類の付かない inventory_component）の直下に、fort インベントリが 9 つ並ぶ（GetInventories は 9）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `建築のホットバーの 4 つの装備状態と、1 つ目の CanRemoveItem（外さない）` → `buildItemsEquipped=---- canRemoveFirst=ok`
