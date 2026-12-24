# fort_locomotion_component

> 要約: キャラクターの歩く速さ、走る速さ、空中での動かしやすさを変えられる`component`です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使いどころ
足の速い役を作る、ぬかるみで遅くする、アスレチックで空中の操作を効かせる、といった調整に使います。

「3秒だけ1.5倍」のように時間で戻る加速なら、[movement_modulator_device](../movement_modulator_device/README.md)が後片付けまでしてくれるので簡単です。

### 動きごとのcomponent
変えたい動きが決まっているなら、次から選びます。どれも同じキャラクターの`entity`に付いていて、`Disable`するとその動きが止まります。

| 変えたい動き | component |
| --- | --- |
| 歩く・走る速さ、空中での操作 | このページ |
| ダッシュの速さとエネルギー | [fort_sprint_component](../fort_sprint_component/README.md) |
| しゃがみ移動 | [fort_crouch_component](../fort_crouch_component/README.md) |
| スライディング | [fort_slide_component](../fort_slide_component/README.md) |
| ジャンプの勢い、ジャンプ禁止 | [fort_jump_component](../fort_jump_component/README.md) |
| ダッシュ中に崖の端で跳ぶ大ジャンプ | [fort_boosted_jump_component](../fort_boosted_jump_component/README.md) |
| 高い段差によじ登る | [fort_mantle_component](../fort_mantle_component/README.md) |
| 低い障害物を走り抜けて越える | [fort_hurdle_component](../fort_hurdle_component/README.md) |
| 体の向き、ターゲットロック | [fort_strafe_component](../fort_strafe_component/README.md) |
| 泳ぐ | [fort_swim_component](../fort_swim_component/README.md) |
| 空から落ちる | [fort_skydive_component](../fort_skydive_component/README.md) |
| グライダー | [fort_glide_component](../fort_glide_component/README.md) |
| ダウンと蘇生 | [fort_down_but_not_out_component](../fort_down_but_not_out_component/README.md) |

## 使い方
`player`ではなく、キャラクターの`entity`に付いています。次の例は、島のルールとして全員の足を速くします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

running_rule_device := class(creative_device):

    # リスポーンを知らせてくれるデバイス
    @editable
    TeamSettings:team_settings_and_inventory_device = team_settings_and_inventory_device{}

    @editable
    RunSpeed:float = 700.0

    @editable
    AirControl:float = 1.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{TeamSettings.TeamMemberSpawnedEvent.Subscribe(OnSpawned)}
        # サブスクライブより前に出ていた人の分
        for (Player : GetPlayspace().GetPlayers()):
            spawn{ApplyTo(Player)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnSpawned(Agent:agent):void =
        spawn{ApplyTo(Agent)}

    # リスポーンした直後は体の準備ができていないことがあるので、0.1秒おきに10回まで試す
    ApplyTo(Agent:agent)<suspends>:void =
        for (Try := 1..10):
            if:
                Character := Agent.GetFortCharacter[]
                Character.IsActive[]
                Locomotion := Character.GetEntity[].GetComponent[fort_locomotion_component]
            then:
                Locomotion.SetRunSpeed(RunSpeed)
                Locomotion.SetAirControl(AirControl)
                return
            Sleep(0.1)
```

倒されてリスポーンすると、キャラクターの`entity`は新しい物に替わり、変えた値は残りません。上の例が出てくるたびに設定し直しているのはそのためです。ほかの移動の`component`も同じなので、この形をそのまま使えます。

### どの速さを変えるか
前へ進んでいる間はいつも「走っている」扱いなので、足を速くしたいときに変えるのは`RunSpeed`です。後ろ向きなど、前以外の動きには`JogSpeed`が使われます。`WalkSpeed`はdigestで「動ける最低の速さ」と説明されていて、これだけを変えても、普通に走る速さは変わりません。

`SidewaysSpeedModifier`と`BackwardSpeedModifier`は、横と後ろへ動くときに掛かる倍率です。digestによると、掛かるのはジョギングと走りの間だけで、歩いている間は掛かりません。撃ち合いで後ろ歩きを不利にしたいなら、`BackwardSpeedModifier`を下げます。

### 範囲の中だけ変える
入ったときに今の値を覚えて、出たら戻します。固定の値で戻すと、ほかの仕掛けで変えた速さまで消えてしまいます。全体は[範囲に入っている間だけ速くする](../../../uefn/06_Samples/SpeedZone.md)にあります。

## 動きと注意点
- 範囲の外の値を入れると、端に収められます。v44.00で倍率に`-1.0`を入れると`0.0`、`3.0`を入れると`1.0`になりました。倍率は`1.0`までなので、横や後ろを前より速くはできません。
- 値は読めますが、`set`では変えられません。`Set…`の関数を使います。
- `Disable`すると、この`component`が受け持つ動きが止まります。`Enable`と`Disable`は、`if`の条件のように、失敗する可能性がある処理を書く場所では呼べません。条件を調べたあと、中身のほうで呼びます。
- v43.12の標準のキャラクターには付いていませんでしたが、v44.00とv44.10では付いていました。プロジェクト設定でキャラクターを差し替えた島では無いこともあるので、`GetComponent[]`の失敗は必ず受けます。
- 下の表の「デフォルト」は、v44.00で標準のキャラクターから読んだ値です。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `RunSpeed` `@editable` | `float` | 前へ走る速さ（cm/秒、デフォルト550）。 |
| `JogSpeed` `@editable` | `float` | 前以外へ動くときの速さ（cm/秒、デフォルト350）。 |
| `WalkSpeed` `@editable` | `float` | 歩く速さ。動ける最低の速さ（cm/秒、デフォルト200）。 |
| `Acceleration` `@editable` | `float` | 加速の上限（cm/秒²、デフォルト700）。 |
| `AirControl` `@editable` | `float` | 空中での動かしやすさ（0〜1、デフォルト0.95）。 |
| `SidewaysSpeedModifier` `@editable` | `float` | 横へ動くときの倍率（0〜1、デフォルト0.8）。 |
| `BackwardSpeedModifier` `@editable` | `float` | 後ろへ動くときの倍率（0〜1、デフォルト0.65）。 |
| `EnterInAirEvent` | `listenable(entity)` | 足が地面を離れたときに届く。 |
| `ExitInAirEvent` | `listenable(entity)` | 地面に戻ったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetRunSpeed` / `SetJogSpeed` / `SetWalkSpeed` | それぞれの速さを変える（0〜10000）。 |
| `SetAcceleration` | 加速の上限を変える（0〜100000）。 |
| `SetAirControl` | 空中での動かしやすさを変える（0〜1）。 |
| `SetSidewaysSpeedModifier` / `SetBackwardSpeedModifier` | 横と後ろの倍率を変える（0〜1）。 |
| `Enable` / `Disable` | この動きを使えるようにする / 止める。 |
| `IsEnabled` | 有効なら成功する。 |

## 関連
- [キャラクターの移動の回避策](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)
- [fort_sprint_component](../fort_sprint_component/README.md)
- [歩きと走り（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/character/fort-locomotion-component/)
