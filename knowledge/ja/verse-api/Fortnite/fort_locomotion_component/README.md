# fort_locomotion_component

> 要約: 歩き・走り・ダッシュの速さ、加速度、空中での操作性。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating base movement capability: ground speeds and airborne directional control
fort_locomotion_component<native><public> := class<final_super><epic_internal>(component, fort_strafeable, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Minimum movement speed (cm/s) the character can move. Clamps at 0.0.
    var<private> WalkSpeed<native><public>:float = external {}

    SetWalkSpeed<native><public>(NewWalkSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while jogging, in cm/s. The character is always running when moving forward, so this applies when it isn't, such as backward.
    var<private> JogSpeed<native><public>:float = external {}

    SetJogSpeed<native><public>(NewJogSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while running, in cm/s. By default, the character is always considered to be running when moving forward, so this is the forward speed.
    var<private> RunSpeed<native><public>:float = external {}

    SetRunSpeed<native><public>(NewRunSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100000.000000}}
    # Sets the maximum acceleration, which is the rate of change of velocity.
    var<private> Acceleration<native><public>:float = external {}

    SetAcceleration<native><public>(NewAcceleration:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1.000000}}
    # Degree of horizontal control, from 0.0 to 1.0, the character has while airborne.
    var<private> AirControl<native><public>:float = external {}

    SetAirControl<native><public>(NewAirControl:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1.000000}}
    # Ground speed multiplier, from 0.0 to 1.0, while moving sideways.
    var SidewaysSpeedModifier<override><native>:float = external {}

    SetSidewaysSpeedModifier<native><override>(NewSidewaysSpeedModifier:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1.000000}}
    # Ground speed multiplier, from 0.0 to 1.0, while moving backwards.
    var BackwardSpeedModifier<override><native>:float = external {}

    SetBackwardSpeedModifier<native><override>(NewBackwardSpeedModifier:float)<transacts>:void

    EnterInAirEvent<native><public>:listenable(entity) = external {}

    ExitInAirEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `WalkSpeed` `@editable` | `var<private> WalkSpeed<native><public>:float = external {}` | キャラクターが移動できる最低の移動速度（cm/s）。下限は0.0。 |
| `JogSpeed` `@editable` | `var<private> JogSpeed<native><public>:float = external {}` | ジョギング中の地上での速さ（cm/s）。前進中のキャラクターは常に走っているため、この値は後ろ向きなど走っていないときに使われる。 |
| `RunSpeed` `@editable` | `var<private> RunSpeed<native><public>:float = external {}` | 走り中の地上での速さ（cm/s）。標準では前進中のキャラクターは常に走っている扱いになるため、これが前進の速さになる。 |
| `Acceleration` `@editable` | `var<private> Acceleration<native><public>:float = external {}` | 最大加速度（速度の変化の割合）を設定する。 |
| `AirControl` `@editable` | `var<private> AirControl<native><public>:float = external {}` | 空中にいる間にキャラクターを水平方向に操作できる度合い（0.0〜1.0）。 |
| `SidewaysSpeedModifier` `@editable` | `var SidewaysSpeedModifier<override><native>:float = external {}` | 横移動しているときの地上速度の倍率（0.0〜1.0）。 |
| `BackwardSpeedModifier` `@editable` | `var BackwardSpeedModifier<override><native>:float = external {}` | 後ろに移動しているときの地上速度の倍率（0.0〜1.0）。 |
| `EnterInAirEvent` | `EnterInAirEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitInAirEvent` | `ExitInAirEvent<native><public>:listenable(entity) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetWalkSpeed](SetWalkSpeed.md) |  |
| [SetJogSpeed](SetJogSpeed.md) |  |
| [SetRunSpeed](SetRunSpeed.md) |  |
| [SetAcceleration](SetAcceleration.md) |  |
| [SetAirControl](SetAirControl.md) |  |
| [SetSidewaysSpeedModifier](SetSidewaysSpeedModifier.md) |  |
| [SetBackwardSpeedModifier](SetBackwardSpeedModifier.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## 実機での挙動
- v43.12: `キャラクターの fort_locomotion_component に SetSprintSpeed / SetWalkSpeed` → `no component`
- v43.12: `プレイヤーの子孫 / シミュレーション全体で fort_locomotion_component の数` → `underPlayer=0 underSim=0`

## 注意点
- v43.12 のエディターでは、プレイヤーのキャラクターの entity・player の entity・シミュレーション全体のどこにも、この component は付いていなかった。この版の既定のキャラクターでは使われていなかった。
- `v44.10` の記録では、標準のキャラクターの entity にこの component が付いていた（1 人で確認）。
