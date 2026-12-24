# fort_weapon_component

> 要約: 武器に関するプロパティを持つ基底コンポーネント。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
# Base component for weapon related properties
fort_weapon_component<native><public> := class<abstract><final_super><internal>(component):
    OnAddedToScene<native><override>():void

    # Indicates whether the weapon is currently holstered
    var<private> IsHolstered<native><public>:logic = external {}

    # Event that is signalled when the weapon holster state changes
    HolsterChangedEvent<native><final><public>:listenable(tuple()) = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `IsHolstered` | `var<private> IsHolstered<native><public>:logic = external {}` | 武器が今しまわれているかどうかを示す。 |
| `HolsterChangedEvent` | `HolsterChangedEvent<native><final><public>:listenable(tuple()) = external {}` | 武器をしまう状態が変わったときに通知するイベント。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnAddedToScene](OnAddedToScene.md) |  |
