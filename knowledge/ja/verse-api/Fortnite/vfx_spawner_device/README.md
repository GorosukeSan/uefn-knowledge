# vfx_spawner_device

> 要約: 用意されたエフェクトを島に置き、Verseから出したり止めたりするデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
ゴールの花火、爆発、燃え続けるたき火のように、決まった場所にエフェクトを出すときに使います。用意された中から選ぶのがこのデバイスで、自分で見た目を作り込むなら[vfx_creator_device](../vfx_creator_device/README.md)です。プレイヤーに付いて動かしたいエフェクトは、[キャラクターのVFX](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md)のほうを見てください。

## 使い方
一度きりのエフェクト（Burst）と、出し続けるエフェクトで、使う関数が違います。

- 一度きり: 出したいときに毎回`Restart`を呼びます。
- 出し続ける: `Enable`で出し、`Disable`で消します。デフォルトでは始めから有効なので、後から出したいときは、開始時に`Disable`を呼んでおきます。

次の例は、ゴールすると、一度きりのエフェクトを並べた順に出します。「エフェクトのタイプ」（*Effect Type*）のデフォルトは、出し続ける方の「連続」（*Continuous*）です。エディタで「断続的」（*Burst*）に変えて、「バースト ビジュアルエフェクト」（*Burst Visual Effect*）から爆発などを選んでおきます。花火は出し続けるエフェクトの方にあり、*Burst*では選べません。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

goal_effect_device := class(creative_device):

    @editable
    Goal:trigger_device = trigger_device{}

    # 出す順に並べる
    @editable
    BurstEffects:[]vfx_spawner_device = array{}

    @editable
    IntervalSeconds:float = 0.4

    OnBegin<override>()<suspends>:void =
        loop:
            Goal.TriggeredEvent.Await()
            for (BurstEffect : BurstEffects):
                BurstEffect.Restart()
                Sleep(IntervalSeconds)
```

`for`の中に`Sleep`を入れているので、並べた順に少しずつずれて出ます。同時に出したいなら、`Sleep`を消すだけです。

`EffectEnabledEvent`と`EffectDisabledEvent`は、エフェクトの有効・無効が切り替わったときに届きます。デバイスどうしの配線で切り替えた分にも合わせて、音や明かりを動かしたいときに使います。

## 宣言
```verse
# Used to place visual effects around your island. You can use these effects to enhance the overall theme and experience of your game.
vfx_spawner_device<native><public> := class<concrete><final>(creative_device_base):
    # Signaled when the effect is enabled.
    EffectEnabledEvent<public>:listenable(tuple()) = external {}

    # Signaled when the effect is disabled.
    EffectDisabledEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Restarts the VFX. Triggers the VFX if it's Burst VFX.
    Restart<native><public>():void
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `EffectEnabledEvent` | `listenable(tuple())` | エフェクトが有効になったときに届く。 |
| `EffectDisabledEvent` | `listenable(tuple())` | エフェクトが無効になったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Restart` | 最初から出し直す。Burstのエフェクトはこれで出す。 |
| `Enable` | エフェクトを出す。 |
| `Disable` | エフェクトを止める。 |

## 関連
- [NiagaraとキャラクターのVFX](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md)
- [効果音とエフェクト（learn.gorosuke.net）](https://learn.gorosuke.net/device/show/effect/)
