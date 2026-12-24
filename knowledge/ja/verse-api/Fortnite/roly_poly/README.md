# roly_poly

> 要約: `roly_poly_spawner_device` からスポーンするローリーポーリー。位置・体力・回復・ダメージの各インターフェースを実装し、`Energy`（0〜100 に丸められる）を取得・設定できる。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Roly Poly spawned from the 'roly_poly_spawner_device'
roly_poly<public> := class<concrete><final>(positional, healthful, healable, damageable):
    # Returns the transform of the Roly Poly
    GetTransform<override>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}

    # Returns the health state of the Roly Poly. This value will be between 0.0 and 'GetMaxHealth'
    GetHealth<override>()<transacts>:float = external {}

    # Sets the health state of the Roly Poly to 'Health'.
    #  * Health state will be clamped between 1.0 and 'GetMaxHealth'.
    #  * Health state cannot be directly set to 0.0. To eliminate the Roly Poly, use the 'Dismiss' function on the spawner instead.
    SetHealth<override>(Health:float)<transacts>:void = external {}

    # Returns the maximum health of the Roly Poly. This value will be between 1.0 and 9999.0.
    GetMaxHealth<override>()<transacts>:float = external {}

    # Sets the maximum health state of the Roly Poly.
    #  * MaxHealth will be clamped between 1.0 and 9999.0.
    #  * Current health state will be scaled up or down based on the scale difference between the old and new MaxHealth state.
    SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}

    # Heal the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no healing.
    # Use 'Heal(:healing_args):void' when healing is being applied from a known instigator and source.
    Heal<override>(Amount:float):void = external {}

    # Heal the Roly Poly by 'Args.Amount'. Setting 'Amount' to less than 0 will cause no healing.
    Heal<override>(Args:healing_args):void = external {}

    # Signaled when healing is applied to the Roly Poly.
    HealedEvent<override>():listenable(healing_result) = external {}

    # Damage the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no damage.
    # Use 'Damage(:damage_args):void' when damage is being applied from a known instigator and source.
    # Damage caused by events will not cause players to be bucked from the Roly Poly.
    Damage<override>(Amount:float):void = external {}

    # Damage the Roly Poly by 'Args.Amount'. Setting 'Amount' to less than 0 will cause no damage.
    # Damage caused by events will not cause players to be bucked from the Roly Poly.
    Damage<override>(Args:damage_args):void = external {}

    # Signaled when damage is applied to the Roly Poly.
    DamagedEvent<override>():listenable(damage_result) = external {}

    # Set/Get the Energy level of the spawned Roly Poly.
    # Energy will be clamped to 0 - 100.
    var Energy<public>:float = external {}

    # Set the Frightened status of the Roly Poly.
    #  * Setting to true will frighten the Roly Poly.
    #  * Setting to false will soothe the Roly Poly.
    #  * An 'agent' can be provided and will be passed back as the signaled events 'agent'.
    #  * Depending on the state the Roly Poly is in, it may take a few seconds for the FrightenedEvent to be signaled. Ex. When a player is in the Roly Poly, it will buck the player and enter the frightened state when it lands on solid ground.
    SetFrightened<public>(Frightened:logic, Agent:?agent):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Energy` | `var Energy<public>:float = external {}` | 出現した Roly Poly のエネルギー量を設定・取得する。エネルギーは 0 から 100 の範囲に収められる。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetTransform](GetTransform.md) | ローリーポリーのトランスフォームを返す。 |
| [GetHealth](GetHealth.md) | ローリーポリーの体力を返す。値は 0.0 から `GetMaxHealth` の間になる。 |
| [SetHealth](SetHealth.md) | ローリーポリーの体力を `Health` に設定する。値は 1.0 から `GetMaxHealth` の範囲に制限される。 |
| [GetMaxHealth](GetMaxHealth.md) | ローリーポリーの最大体力を返す。値は 1.0 から 9999.0 の間になる。 |
| [SetMaxHealth](SetMaxHealth.md) | ローリーポリーの最大体力を設定する。値は 1.0 から 9999.0 の範囲に制限され、現在の体力は新旧の最大体力の比率に応じて増減する。 |
| [Heal](Heal.md) | ローリーポリーを `Amount` ぶん発信元なしで回復する。`Amount` が 0 未満なら回復せず、発信元と回復元が分かる場合は `healing_args` を取るオーバーロードを使う。 |
| [HealedEvent](HealedEvent.md) | ローリーポリーが回復されたときに通知されるイベント。`healing_result` を送る。 |
| [Damage](Damage.md) | ローリーポリーに、`Amount` ぶんのダメージを発信元なしで与える。`Amount` が 0 未満ならダメージは発生せず、発信元とダメージ元が分かる場合は `damage_args` を取るオーバーロードを使う。 |
| [DamagedEvent](DamagedEvent.md) | ローリーポリーにダメージが与えられたときに通知されるイベント。`damage_result` を送る。 |
| [SetFrightened](SetFrightened.md) | ローリーポリーの怯え状態を設定する。`true` で怯えさせ、`false` でなだめる。`Agent` を渡すと、通知されるイベントの `agent` として返される。 |
