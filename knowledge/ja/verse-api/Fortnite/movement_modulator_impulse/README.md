# movement_modulator_impulse

> 要約: プレイヤーを前や上へ飛ばす力の設定です。`movement_modulator_device`の`Impulse`に入れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
[movement_modulator_device](../movement_modulator_device/README.md)が作動したときに、相手をどの向きへ、どれくらい強く飛ばすかを決めます。デバイスの`Impulse`は`?movement_modulator_impulse`なので、飛ばすなら`option{…}`で包んで入れ、飛ばさないなら`false`にします。

前がどちらを指すかは`ShouldUseInstigatorForward`で選びます。

| 値 | 前の向き | 向いている物 |
| --- | --- | --- |
| `true` | 飛ばされる人が向いている方 | ダッシュ、踏み切り台 |
| `false` | デバイスが向いている方 | 大砲、決まった場所へ運ぶ発射台、ノックバック |

## 使い方
ボタンを押すと3秒後に、範囲の中にいる全員をデバイスの向きへ打ち出す大砲です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

group_cannon_device := class(creative_device):

    @editable
    FireButton:button_device = button_device{}

    # この中にいる人を打ち出す
    @editable
    LoadZone:mutator_zone_device = mutator_zone_device{}

    # 飛ばしたい方へ向けて置く
    @editable
    Modulator:movement_modulator_device = movement_modulator_device{}

    @editable
    ForwardPower:float = 3000.0

    @editable
    UpPower:float = 1500.0

    @editable
    FuseSeconds:float = 3.0

    OnBegin<override>()<suspends>:void =
        # 何人でも続けて飛ばせるようにして、速度の効果は外す
        set Modulator.ResetDelay = 0.0
        set Modulator.Speed = false
        Push := movement_modulator_impulse:
            Impulse := vector3{Forward := ForwardPower, Up := UpPower}
            ShouldUseInstigatorForward := false
            ShouldApplyUpwardImpulseToProps := false
        set Modulator.Impulse = option{Push}
        loop:
            FireButton.InteractedWithEvent.Await()
            Sleep(FuseSeconds)
            for (Agent : LoadZone.GetAgentsInVolume()):
                Modulator.Activate(Agent)
```

飛ばす相手は、押したときではなく打ち出す瞬間に調べています。3秒の間に範囲から出た人は飛ばず、後から入った人は飛びます。`loop`で1回ずつ受けるので、待っている間にもう一度押されても、二重には打ち出しません。

デバイスを飛ばしたい方へ向けて置き、プレイヤーが直接踏まない場所にします。踏んで作動したときも、同じ力で飛ぶためです。

人の向きへ飛ばして、台ごとに強さを変える形は[ジャンプ台のサンプル](../../../uefn/06_Samples/JumpPad.md)にあります。

## 動きと注意点
- `Impulse`で効くのは`Forward`と`Up`だけです。`Left`に値を入れても横へは飛びません。横へ飛ばすときは、`ShouldUseInstigatorForward`を`false`にして、デバイスの方を回します。
- 強さの目安は、`Up`が1500で高さ4mほどでした（v44.10）。詳細パネルのデフォルトは、「前方の勢い」（*Forward Impulse*）が2000、「上向きの勢い」（*Upward Impulse*）が600です。
- 詳細パネルの「勢いを適用する」（*Apply Impulse*）は、デフォルトではオフです。Verseで`Impulse`を入れるか、これをオンにするまで、デバイスは速度の効果だけを付けます。
- `ShouldUseInstigatorForward`にあたる詳細パネルの設定は「遠隔の勢いをプレイヤーの向きに関連付けて適用」（*Apply Remote Impulse Relative to Player Direction*）で、デフォルトはオンです。設定の説明では、踏んだときではなく、`Activate`のように離れた所から作動させたときの向きを選ぶ物とされています。

## 宣言
```verse
# Used by `movement_modulator_device.Impulse` to set the impulse effect.
movement_modulator_impulse<public> := class:
    # An impulse applied relative to the forward of the device or agent, as defined by `ShouldUseInstigatorForward`. Only forward and up are applied.
    var Impulse<public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # Determines if the `Impulse.Up` applies to physical creative_props.
    var ShouldApplyUpwardImpulseToProps<public>:logic = external {}

    # If true, `Impulse` is applied relative to the instigator`s forward.
    # If false, `Impulse` is applied relative to the device`s forward.
    var ShouldUseInstigatorForward<public>:logic = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Impulse` | `var vector3` | 飛ばす力。`Forward`と`Up`だけが効く。型は`/Verse.org/SpatialMath`の`vector3`。 |
| `ShouldUseInstigatorForward` | `var logic` | `true`なら飛ばされる人の向き、`false`ならデバイスの向きを前にする。 |
| `ShouldApplyUpwardImpulseToProps` | `var logic` | 物理で動く`creative_prop`にも、上向きの力をかけるかどうか。 |

## 関連
- [movement_modulator_device](../movement_modulator_device/README.md)
- [踏んだら打ち上げるジャンプ台](../../../uefn/06_Samples/JumpPad.md)
- [移動のcomponentとノックバック](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)
