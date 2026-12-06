# fort_item_ability_component

> 要約: アイテムにアビリティを持たせる `component`。`ComponentData` と `Equipped` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_item_ability_component<native><public> := class<final><final_super>(component):
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ItemAbilities` `@editable` | `var<private> ItemAbilities<native><public>:[]?ability(ability_context, ability_effect) = external {}` |  |
| `ItemEquippedAbilities` `@editable` | `var<private> ItemEquippedAbilities<native><public>:[]?ability(ability_context, ability_effect) = external {}` |  |
| `ComponentData` | `var<private> ComponentData<native><public>:fort_item_ability_component_data = external {}` |  |
| `Equipped` | `var<private> Equipped<native><public>:logic = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddItemAbility](AddItemAbility.md) |  |
| [AddItemEquippedAbility](AddItemEquippedAbility.md) |  |
