# fort_inventory_component

> 要約: Fortnite のインベントリに共通する基底クラス。適切な既定の UI と挙動を持つ。`inventory_component` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
# `fort_inventory_component` is a shared class for all Fortnite inventories, with appropriate default UI and behavior. The HUD when using the BR Style Inventory Configuration will only be shown when using the default configuration. If new inventories are added you will need to create your own custom HUD using Verse UI.
fort_inventory_component<native><public> := class<epic_internal>(inventory_component):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetMaxSlots](GetMaxSlots.md) | Returns the total number of slots in this inventory. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
