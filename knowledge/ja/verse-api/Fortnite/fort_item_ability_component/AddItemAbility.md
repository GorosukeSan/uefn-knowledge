# fort_item_ability_component.AddItemAbility

> 要約: アイテムのアビリティを追加する。`ability(ability_context, ability_effect)` を受け取る。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
AddItemAbility<native><public>(InAbility:ability(ability_context, ability_effect))<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 挙動のまとめ
- 能力を作るには `/Fortnite.com/Abilities` の ability の派生が要る。
- `@available {MinUploadedAtFNVersion := 4200}`。

## 実機での挙動
- v44.00: `entity に付けた fort_item_ability_component に AddItemAbility（同じ物を 2 回）・AddItemEquippedAbility → 配列の長さと中身` → `default=0 item=2 equipped=1 firstSome=1 isEquipped=0`
