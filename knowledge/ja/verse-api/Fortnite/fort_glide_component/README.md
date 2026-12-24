# fort_glide_component

> 要約: グライダーの設定と有効・無効。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating a deployable glider providing steerable, speed-limited descent
fort_glide_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100.000000}}
    # Horizontal friction applied while gliding, damping lateral drift.
    var<private> LateralFriction<native><public>:float = external {}

    SetLateralFriction<native><public>(NewLateralFriction:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum horizontal speed while gliding, in cm/s.
    var<private> MaxLateralSpeed<native><public>:float = external {}

    SetMaxLateralSpeed<native><public>(NewMaxLateralSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum downward speed while gliding, in cm/s.
    var<private> TerminalVelocity<native><public>:float = external {}

    SetTerminalVelocity<native><public>(NewTerminalVelocity:float)<transacts>:void

    @editable {}
    # If true, the glider can be redeployed mid-air when the character is at a sufficient height.
    var<private> GliderRedeploy<native><public>:logic = external {}

    SetGliderRedeploy<native><public>(NewGliderRedeploy:logic)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100000.000000}}
    # Minimum height above the ground at which the glider can be deployed, in cm.
    var<private> MinimumDeployHeight<native><public>:float = external {}

    SetMinimumDeployHeight<native><public>(NewMinimumDeployHeight:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100000.000000}}
    # Height above the ground at which the glider deploys automatically, in cm.
    var<private> AutoDeployHeight<native><public>:float = external {}

    SetAutoDeployHeight<native><public>(NewAutoDeployHeight:float)<transacts>:void

    EnterGlideEvent<native><public>:listenable(entity) = external {}

    ExitGlideEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `LateralFriction` `@editable` | `var<private> LateralFriction<native><public>:float = external {}` | 滑空中にかかる水平方向の摩擦。横へ流れる動きを抑える。 |
| `MaxLateralSpeed` `@editable` | `var<private> MaxLateralSpeed<native><public>:float = external {}` | 滑空中の水平方向の最大速度（cm/s）。 |
| `TerminalVelocity` `@editable` | `var<private> TerminalVelocity<native><public>:float = external {}` | 滑空中の下向きの最大速度（cm/s）。 |
| `GliderRedeploy` `@editable` | `var<private> GliderRedeploy<native><public>:logic = external {}` | trueの場合、キャラクターが十分な高さにいれば、空中でグライダーを開き直せる。 |
| `MinimumDeployHeight` `@editable` | `var<private> MinimumDeployHeight<native><public>:float = external {}` | グライダーを開ける地面からの最低の高さ（cm）。 |
| `AutoDeployHeight` `@editable` | `var<private> AutoDeployHeight<native><public>:float = external {}` | グライダーが自動で開く地面からの高さ（cm）。 |
| `EnterGlideEvent` | `EnterGlideEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitGlideEvent` | `ExitGlideEvent<native><public>:listenable(entity) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetLateralFriction](SetLateralFriction.md) |  |
| [SetMaxLateralSpeed](SetMaxLateralSpeed.md) |  |
| [SetTerminalVelocity](SetTerminalVelocity.md) |  |
| [SetGliderRedeploy](SetGliderRedeploy.md) |  |
| [SetMinimumDeployHeight](SetMinimumDeployHeight.md) |  |
| [SetAutoDeployHeight](SetAutoDeployHeight.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## 実機での挙動
- v43.12: `fort_glide_component の IsEnabled` → `no component`

## 注意点
- v43.12 のエディターでは、プレイヤーのキャラクターの entity・player の entity・シミュレーション全体のどこにも、この component は付いていなかった。この版の既定のキャラクターでは使われていなかった。
- `v44.10` の記録では、標準のキャラクターの entity にこの component が付いていた（1 人で確認）。
