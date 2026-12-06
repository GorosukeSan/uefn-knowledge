# fort_weapon_component

> 要約: 武器に関するプロパティを持つ基底コンポーネント。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Armory`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Base component for weapon related properties
fort_weapon_component<native><public> := class<abstract><final_super><internal>(component):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `IsHolstered` | `var<private> IsHolstered<native><public>:logic = external {}` | Indicates whether the weapon is currently holstered |
| `HolsterChangedEvent` | `HolsterChangedEvent<native><final><public>:listenable(tuple()) = external {}` | Event that is signalled when the weapon holster state changes |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnAddedToScene](OnAddedToScene.md) |  |
