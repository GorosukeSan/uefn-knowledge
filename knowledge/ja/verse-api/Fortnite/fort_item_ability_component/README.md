# fort_item_ability_component

> 要約: アイテムにアビリティを持たせる `component`。`ComponentData` と `Equipped` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_item_ability_component<native><public> := class<final><final_super>(component):
    @editable {}
    var<private> ItemAbilities<native><public>:[]?ability(ability_context, ability_effect) = external {}

    AddItemAbility<native><public>(InAbility:ability(ability_context, ability_effect))<transacts>:void

    @editable {}
    var<private> ItemEquippedAbilities<native><public>:[]?ability(ability_context, ability_effect) = external {}

    AddItemEquippedAbility<native><public>(InAbility:ability(ability_context, ability_effect))<transacts>:void

    var<private> ComponentData<native><public>:fort_item_ability_component_data = external {}

    var<private> Equipped<native><public>:logic = external {}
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

## 挙動のまとめ
- held item に足すと `Equipped` は false → Equip 後 true → Unequip 後 false（確認済み（v44.00 実機）: Equip / Unequip の 2 つの向きで）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `held_item_template / pistol_template / アサルトライフルに fort_item_ability_component があるか・既定の数` → `held/pistol/AR: none none none`
- 片側だけ確認（v44.00 実機）: `held item に fort_item_ability_component を足し、Equip / Unequip で Equipped が変わるか` → `addedComp equippedFlag before=f afterEquip=t afterUnequip=f`
