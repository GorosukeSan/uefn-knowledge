# inventory_component.GetEquippedItems

> 要約: 装備中のアイテム（entity）の配列。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
GetEquippedItems<final><native><public>():[]entity
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Equip の前後と Unequip 後の GetEquippedItems` → `before=0 afterEquip=1 isItem=true afterUnequip=0`
