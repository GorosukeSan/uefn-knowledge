# movement_modulator_device

> 要約: 踏んだ人や乗り物を、しばらく速くしたり、前や上へ飛ばしたりするデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
ダッシュ床、ジャンプ台、加速の薬のように、短い時間だけ動きを変えたいときに使います。Verseから呼べば、踏んでいない人にも効果を付けられます。

速度の効果は、付けてから決めた秒数で切れます（デフォルトは3秒）。範囲の中にいる間ずっと速くしたい場合は、走る速さそのものを変える[範囲のサンプル](../../../uefn/06_Samples/SpeedZone.md)の形が合います。ジャンプの高さやスタミナまで変えるなら、[移動のcomponent](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)を使います。

## 使い方
効果の付け方は2つあります。

- `Activate(Agent)`: デバイスの`Speed`と`Impulse`をそのまま付けます。踏んだときと同じ効果を出したいときに使います。
- `ApplyMovementSpeed(Agent, …)`: 引数で渡した速度だけを付けます。強さや秒数をその場で決めたいときに使います。

次の例は、薬を飲むと5秒だけ速くなり、罠を踏むとその場で切れます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

speed_potion_device := class(creative_device):

    @editable
    PotionButton:button_device = button_device{}

    @editable
    Trap:trigger_device = trigger_device{}

    @editable
    Modulator:movement_modulator_device = movement_modulator_device{}

    # 元の速さに掛ける倍率
    @editable
    Multiplier:float = 1.5

    @editable
    EffectSeconds:float = 5.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            PotionButton.InteractedWithEvent.Subscribe(OnDrink)
            Trap.TriggeredEvent.Subscribe(OnTrapped)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnDrink(Agent:agent):void =
        Boost := movement_modulator_speed{SpeedMultiplier := Multiplier, Duration := EffectSeconds}
        Modulator.ApplyMovementSpeed(Agent, Boost)

    OnTrapped(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Modulator.ClearMovementSpeed(Agent)
```

`ClearMovementSpeed`が消すのは速度の効果だけで、飛ばされている途中の勢いは止まりません。全員の効果をまとめて外すなら`DeactivateForAll`です。

### 飛ばす向きと強さ
`Impulse`に[movement_modulator_impulse](../movement_modulator_impulse/README.md)を入れると、`Activate`で相手を飛ばせます。効くのは前と上の成分だけで、横へは飛ばせません。前がデバイスの向きか踏んだ人の向きかは`ShouldUseInstigatorForward`で選びます。1台で強さを変えながら使い回す形は、[ジャンプ台のサンプル](../../../uefn/06_Samples/JumpPad.md)にあります。

## 動きと注意点
- `ResetDelay`は、作動してから次に作動できるまでの秒数です。負の数にすると、1回で終わりになります。デフォルトは`0.0`で、大勢が続けて使えます。
- 無効の間に`Activate`を呼んでも`ActivationEvent`は届かず、有効に戻すと呼ぶたびに1回ずつ届きました（v44.00）。
- `Speed`を`false`にすると速度の効果、`Impulse`を入れなければ飛ばす効果が付きません。片方だけ使うときは、もう片方を空にします。
- 効果を受けている最中に`SpeedMultiplier`を変えても、その人の速さは変わりません。付け直す必要があります。
- 当たり判定の`DoesBaseCollide`は、土台が見えているときだけ効きます。

## 宣言
```verse
# Used to temporarily modify the speed of `agent`s and vehicles.
movement_modulator_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is activated by an `agent`.
    # Sends the `agent` that activated this device.
    ActivationEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates this device's movement effect on `Agent`.
    Activate<public>(Agent:agent):void = external {}

    # Removes the movement effect from `Agent`.
    Deactivate<public>(Agent:agent)<transacts>:void = external {}

    # Removes the movement effect from all Agents.
    DeactivateForAll<public>()<transacts>:void = external {}

    # The speed multiplier and duration effect that is applied to the agent or piloted vehicle when the device is stepped on.
    # If false, no speed effect is applied.
    var Speed<public>:?movement_modulator_speed = external {}

    # The impulse effect that is applied to an agent who steps on the device.
    # If a value is not specified, no impulse is applied.
    var Impulse<public>:?movement_modulator_impulse = external {}

    # The time, in seconds, after the device is activated before it can be activated again.
    # A negative value means that the device never resets.
    var ResetDelay<public>:float = external {}

    # Determines if players who step on the device`s base can activate the device.
    var ShouldAffectPlayers<public>:logic = external {}

    # Determines if non-player agents who step on the device`s base can activate the device.
    var ShouldAffectNPCs<public>:logic = external {}

    # Determines if the base is visible.
    var ShouldShowBase<public>:logic = external {}

    # Determines if the VFX are visible.
    var ShouldPlayBaseVisualEffects<public>:logic = external {}

    # Determines if the device`s base has collision. Only affects collision if visible.
    var DoesBaseCollide<public>:logic = external {}

    # Determines if audio and visual effects are applied to agents when the device is activated.
    var ShouldPlayActivateEffects<public>:logic = external {}

    # Changes the color of the device`s base. A color with a `NaN`, `Inf` or `-Inf` channel is ignored.
    var BaseColor<public>:color = external {}

    # Clears movement speed effects from the provided `Agent` applied by this device.
    # This does not affect velocity or impulses.
    ClearMovementSpeed<public>(Agent:agent):void = external {}

    # Applies the provided `SpeedEffect` to the `Agent`.
    ApplyMovementSpeed<public>(Agent:agent, MovementSpeed:movement_modulator_speed):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ActivationEvent` | `listenable(agent)` | 作動したときに届く。作動させた人を渡す。 |
| `Speed` | `?movement_modulator_speed` | 作動したときに付ける速度の効果。`false`なら付けない。 |
| `Impulse` | `?movement_modulator_impulse` | 作動したときに飛ばす力。空なら飛ばさない。 |
| `ResetDelay` | `float` | 次に作動できるまでの秒数。負の数なら二度と作動しない。 |
| `ShouldAffectPlayers` | `logic` | プレイヤーが踏んだときに作動するか。 |
| `ShouldAffectNPCs` | `logic` | NPCが踏んだときに作動するか。 |
| `ShouldShowBase` | `logic` | 土台を見せるか。 |
| `DoesBaseCollide` | `logic` | 土台に当たり判定を付けるか（見えているときだけ）。 |
| `BaseColor` | `color` | 土台の色。`NaN`や`Inf`を含む色は無視される。 |
| `ShouldPlayBaseVisualEffects` | `logic` | 土台のエフェクトを出すか。 |
| `ShouldPlayActivateEffects` | `logic` | 作動したとき、相手に音とエフェクトを付けるか。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Activate` | デバイスの効果を1人に付ける。 |
| `Deactivate` | 1人から効果を外す。 |
| `DeactivateForAll` | 全員から効果を外す。 |
| `ApplyMovementSpeed` | 渡した速度の効果を1人に付ける。 |
| `ClearMovementSpeed` | 1人から速度の効果だけを外す。 |
| `Enable` | デバイスを有効にする。 |
| `Disable` | デバイスを無効にする。 |

## 関連
- [踏んだら打ち上げるジャンプ台](../../../uefn/06_Samples/JumpPad.md)
- [範囲に入っている間だけ速くする](../../../uefn/06_Samples/SpeedZone.md)
