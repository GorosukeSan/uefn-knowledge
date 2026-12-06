# fort_item_ability_component.AddItemEquippedAbility

> 要約: アイテムを装備したときのアビリティを追加する。`ability(ability_context, ability_effect)` を受け取る。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
AddItemEquippedAbility<native><public>(InAbility:ability(ability_context, ability_effect))<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
