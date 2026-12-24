# fort_crouch_component

> 要約: しゃがみ移動の速さと有効・無効。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating crouch settings to drive Fortnite crouched movement
fort_crouch_component<native><public> := class<final_super><epic_internal>(component, enableable, fort_strafeable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while walking crouched, in cm/s.
    var<private> CrouchWalkSpeed<native><public>:float = external {}

    SetCrouchWalkSpeed<native><public>(NewCrouchWalkSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while jogging crouched, in cm/s. The character is always running when moving forward, so this applies when it isn't, such as backward.
    var<private> CrouchJogSpeed<native><public>:float = external {}

    SetCrouchJogSpeed<native><public>(NewCrouchJogSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while running crouched, in cm/s. By default, the character is always considered to be running when moving forward, so this is the forward crouched speed.
    var<private> CrouchRunSpeed<native><public>:float = external {}

    SetCrouchRunSpeed<native><public>(NewCrouchRunSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1.000000}}
    # Ground speed multiplier, from 0.0 to 1.0, while moving sideways crouched.
    var SidewaysSpeedModifier<override><native>:float = external {}

    SetSidewaysSpeedModifier<native><override>(NewSidewaysSpeedModifier:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1.000000}}
    # Ground speed multiplier, from 0.0 to 1.0, while moving backwards crouched.
    var BackwardSpeedModifier<override><native>:float = external {}

    SetBackwardSpeedModifier<native><override>(NewBackwardSpeedModifier:float)<transacts>:void

    EnterCrouchEvent<native><public>:listenable(entity) = external {}

    ExitCrouchEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CrouchWalkSpeed` `@editable` | `var<private> CrouchWalkSpeed<native><public>:float = external {}` | しゃがみ歩きのときの地上での速度（cm/s）。 |
| `CrouchJogSpeed` `@editable` | `var<private> CrouchJogSpeed<native><public>:float = external {}` | しゃがみジョグのときの地上での速度（cm/s）。キャラクターは前に進むときは常に走るため、後退など前進以外のときに適用される。 |
| `CrouchRunSpeed` `@editable` | `var<private> CrouchRunSpeed<native><public>:float = external {}` | しゃがみ走り中の地上での速さ（cm/s）。標準では前進中のキャラクターは常に走っている扱いになるため、これがしゃがんで前進するときの速さになる。 |
| `SidewaysSpeedModifier` `@editable` | `var SidewaysSpeedModifier<override><native>:float = external {}` | しゃがんで横移動しているときの地上速度の倍率（0.0〜1.0）。 |
| `BackwardSpeedModifier` `@editable` | `var BackwardSpeedModifier<override><native>:float = external {}` | しゃがんで後ろに移動しているときの地上速度の倍率（0.0〜1.0）。 |
| `EnterCrouchEvent` | `EnterCrouchEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitCrouchEvent` | `ExitCrouchEvent<native><public>:listenable(entity) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetCrouchWalkSpeed](SetCrouchWalkSpeed.md) |  |
| [SetCrouchJogSpeed](SetCrouchJogSpeed.md) |  |
| [SetCrouchRunSpeed](SetCrouchRunSpeed.md) |  |
| [SetSidewaysSpeedModifier](SetSidewaysSpeedModifier.md) |  |
| [SetBackwardSpeedModifier](SetBackwardSpeedModifier.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## 実機での挙動
- v43.12: `fort_crouch_component の IsEnabled` → `no component`

## 注意点
- v43.12 のエディターでは、プレイヤーのキャラクターの entity・player の entity・シミュレーション全体のどこにも、この component は付いていなかった。この版の既定のキャラクターでは使われていなかった。
- `v44.10` の記録では、標準のキャラクターの entity にこの component が付いていた（1 人で確認）。
