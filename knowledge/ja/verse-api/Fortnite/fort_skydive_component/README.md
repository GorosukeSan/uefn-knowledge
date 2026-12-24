# fort_skydive_component

> 要約: 空から落ちるときの速さと、横への動かしやすさを決める`component`です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使いどころ
空中のリングをくぐるコースや、ゆっくり落ちる月面のような島に使います。グライダーを開いたあとの動きは[fort_glide_component](../fort_glide_component/README.md)です。

決めた範囲で浮かせたいだけなら、置くだけで使える[skydive_volume_device](../skydive_volume_device/README.md)もあります。

## 使い方
落ち方には2種類あり、設定も別々です。体を広げて落ちる普通の自由落下が`FreeFall…`、頭から急降下するのが`Diving…`です。ゆっくり落としたいなら、両方変えないと、急降下すれば速く落ちられてしまいます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 低重力の島。Bodyはキャラクターのentity
UseSlowFall<public>(Body:entity):void =
    if (Skydive := Body.GetComponent[fort_skydive_component]):
        Skydive.SetFreeFallTerminalVelocity(400.0)
        Skydive.SetDivingTerminalVelocity(900.0)
        # 横へは大きく動けるように
        Skydive.SetFreeFallMaxLateralSpeed(1800.0)
```

急降下の速さは体の角度で変わり、真下を向いたときに`DivingTerminalVelocity`になります。その間の角度では、二つの値の間の速さになります。

## 動きと注意点
- `Disable`すると自由落下にならず、グライダーも開けなくなります（v44.10）。塔から飛び降りて近道されるのを防ぐときに使えます。
- 落ちる速さは正の数で書きます。v44.00で`-4000.0`を入れると`0.0`になりました。
- v43.12までの`TerminalVelocity`、`MaxLateralSpeed`、`LateralFriction`は無くなり、v44.00から`FreeFall…`と`Diving…`に分かれています。
- 途中参加の人とリスポーンした人には掛かっていないので、出てくるたびに設定します（[書き方](../fort_locomotion_component/README.md)）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating free-fall descent with lateral steering and a capped fall speed
fort_skydive_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100000.000000}}
    # Maximum acceleration achievable while skydiving, in cm/s^2.
    var<private> MaxAcceleration<native><public>:float = external {}

    SetMaxAcceleration<native><public>(NewMaxAcceleration:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100.000000}}
    # Horizontal friction applied while diving, damping lateral drift.
    var<private> DivingLateralFriction<native><public>:float = external {}

    SetDivingLateralFriction<native><public>(NewDivingLateralFriction:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum horizontal speed while diving, in cm/s.
    var<private> DivingMaxLateralSpeed<native><public>:float = external {}

    SetDivingMaxLateralSpeed<native><public>(NewDivingMaxLateralSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum downward speed while diving straight down, in cm/s. Blended with FreeFallTerminalVelocity by dive angle.
    var<private> DivingTerminalVelocity<native><public>:float = external {}

    SetDivingTerminalVelocity<native><public>(NewDivingTerminalVelocity:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100.000000}}
    # Horizontal friction applied while free falling without diving, damping lateral drift.
    var<private> FreeFallLateralFriction<native><public>:float = external {}

    SetFreeFallLateralFriction<native><public>(NewFreeFallLateralFriction:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum horizontal speed while free falling without diving, in cm/s.
    var<private> FreeFallMaxLateralSpeed<native><public>:float = external {}

    SetFreeFallMaxLateralSpeed<native><public>(NewFreeFallMaxLateralSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum downward speed while free falling without diving, in cm/s.
    var<private> FreeFallTerminalVelocity<native><public>:float = external {}

    SetFreeFallTerminalVelocity<native><public>(NewFreeFallTerminalVelocity:float)<transacts>:void

    EnterSkydiveEvent<native><public>:listenable(entity) = external {}

    ExitSkydiveEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `FreeFallTerminalVelocity` `@editable` | `float` | 自由落下の速さの上限（cm/秒、デフォルト1200）。 |
| `FreeFallMaxLateralSpeed` `@editable` | `float` | 自由落下中の横の速さの上限（cm/秒、デフォルト1200）。 |
| `FreeFallLateralFriction` `@editable` | `float` | 自由落下中の、横へ流れる勢いを弱める摩擦（1/秒、デフォルト0.8）。 |
| `DivingTerminalVelocity` `@editable` | `float` | 真下へ急降下する速さの上限（cm/秒、デフォルト6000）。 |
| `DivingMaxLateralSpeed` `@editable` | `float` | 急降下中の横の速さの上限（cm/秒、デフォルト2400）。 |
| `DivingLateralFriction` `@editable` | `float` | 急降下中の、横へ流れる勢いを弱める摩擦（1/秒、デフォルト1.5）。 |
| `MaxAcceleration` `@editable` | `float` | スカイダイブ中の加速の上限（cm/秒²、デフォルト4096）。 |
| `EnterSkydiveEvent` | `listenable(entity)` | スカイダイブを始めたときに届く。 |
| `ExitSkydiveEvent` | `listenable(entity)` | スカイダイブが終わったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetFreeFallTerminalVelocity` / `SetDivingTerminalVelocity` | 落ちる速さの上限を変える（0〜10000）。 |
| `SetFreeFallMaxLateralSpeed` / `SetDivingMaxLateralSpeed` | 横の速さの上限を変える（0〜10000）。 |
| `SetFreeFallLateralFriction` / `SetDivingLateralFriction` | 横の摩擦を変える（0〜100）。 |
| `SetMaxAcceleration` | 加速の上限を変える（0〜100000）。 |
| `Enable` / `Disable` | スカイダイブできるようにする / 禁止する。 |
| `IsEnabled` | スカイダイブできるなら成功する。 |

## 関連
- [fort_glide_component](../fort_glide_component/README.md)
- [キャラクターの移動の回避策](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)
- [スカイダイブの調整（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/character/fort-skydive-component/)
