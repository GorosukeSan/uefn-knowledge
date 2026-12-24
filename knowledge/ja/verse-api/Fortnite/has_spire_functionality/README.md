# has_spire_functionality

> 要約: スパイア系デバイスで共通する機能のためのインターフェース。`enableable` を継承する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# An interface for shared functionality between different spire devices
has_spire_functionality<public> := interface<epic_internal>(enableable):
    # Determines the distance where approaching players activate the Spire.
    var ActivationDistance<public>:float

    # If this Spire is currently activated.
    #  * Succeeds if activated. Fails if deactivated
    #  * An activated will react to enemies and take damage
    #  * Becomes activated from being enabled and players entering the `Activation Distance`
    IsActivated<public>()<transacts><decides>:void

    # Triggers when the Spire becomes activated from players entering the `Activation Distance`
    ActivateEvent<public>:listenable(?agent)

    # Triggers when the Spire becomes deactivated, either from players leaving the `Activation Distance`
    DeactivateEvent<public>:listenable(tuple())

    # Spawns the Spire, causing it to become visible and enabling collision
    #  *  Does nothing if the Spire is already spawned or destroyed
    Spawn<public>():void

    # Succeeds if this Spire is in a spawned state. Fails if the Spire is destroyed or has not spawned.
    IsSpawned<public>()<transacts><decides>:void

    # Sets the Spire’s health to zero, destroying it.
    Destroy<public>():void

    # Succeeds if this Spire’s health has reached 0. Fails otherwise
    IsDestroyed<public>()<transacts><decides>:void

    # Triggers when the Spire is destroyed from damage or events
    DestroyEvent<public>:listenable(?agent)

    # Resets the Spire to its initial state.
    (/Fortnite.com/Devices/has_spire_functionality:)Reset<public>():void

    # The maximum health of this Spire.
    var<private> MaxHealth<public>:float

    # The Spire's current health. Clamped between 0 and `MaxHealth`.
    #  * Setting this value does nothing if the Spire is destroyed.
    var Health<public>:float

    # Determines if a Spire-specific icon should be displayed on the map while the Spire is spawned
    var ShowMapIcon<public>:logic
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ActivationDistance` | `var ActivationDistance<public>:float` | 近づいてきたプレイヤーがSpireを起動する距離を決める。 |
| `ActivateEvent` | `ActivateEvent<public>:listenable(?agent)` | プレイヤーが`Activation Distance`に入ってSpireが起動したときに発生する。 |
| `DeactivateEvent` | `DeactivateEvent<public>:listenable(tuple())` | プレイヤーが`Activation Distance`から出るなどしてSpireが停止したときに発生する。 |
| `DestroyEvent` | `DestroyEvent<public>:listenable(?agent)` | ダメージやイベントでSpireが破壊されたときに発生する。 |
| `MaxHealth` | `var<private> MaxHealth<public>:float` | このSpireの最大体力。 |
| `Health` | `var Health<public>:float` | Spireの現在の体力。0〜`MaxHealth`の範囲に制限される。* Spireが破壊されている場合、この値を設定しても何も起きない。 |
| `ShowMapIcon` | `var ShowMapIcon<public>:logic` | Spireが出現している間、Spire専用のアイコンをマップに表示するかどうかを決める。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [IsActivated](IsActivated.md) | スパイアが起動していれば成功し、停止していれば失敗する（`<decides>`）。 |
| [Spawn](Spawn.md) | スパイアをスポーンさせ、表示してコリジョンを有効にする。すでにスポーン済み、または破壊済みの場合は何もしない。 |
| [IsSpawned](IsSpawned.md) | スパイアがスポーン済みなら成功する。破壊済み、または未スポーンなら失敗する（`<decides>`）。 |
| [Destroy](Destroy.md) | スパイアの体力をゼロにして破壊する。 |
| [IsDestroyed](IsDestroyed.md) | スパイアの体力が0になっていれば成功する（`<decides>`）。 |
| [Reset](Reset.md) | スパイアを初期状態に戻す。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
