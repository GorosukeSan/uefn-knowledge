# healing_cactus_device

> 要約: 実をつけるサボテンを出すデバイスです。実がはじけると、近くの人の体力が回復します。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
敵と奪い合う回復地点や、ボス戦の途中で頼れる補給に使います。はじけると爆発する方の植物は[wilds_plant_device](../wilds_plant_device/README.md)です。回復の量や速さを細かく決めたい場合は、[healthful](../healthful/README.md)の関数で直接回復させます。

## 使い方
デフォルトでは、置いておくだけで育ち、はじけてから15秒で次の実がつきます。次の例は、救護ボタンを押した人が、離れた場所のサボテンをまとめてはじけさせ、そこで戦っている仲間を回復させます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

field_hospital_device := class(creative_device):

    @editable
    RescueButton:button_device = button_device{}

    @editable
    Cacti:[]healing_cactus_device = array{}

    OnBegin<override>()<suspends>:void =
        loop:
            Rescuer := RescueButton.InteractedWithEvent.Await()
            for (Cactus : Cacti):
                Cactus.Burst(Rescuer)
```

`Burst`には、押した人を渡しています。渡さない`Burst()`では、「回復の対象」（*Heal Targets*）が「全員」（*Everyone*）のときしか回復しません。デフォルトは「全員」ですが、同じチームだけに変えたときに、人を渡していないと誰も回復しなくなります。

## 動きと注意点
- 近くに人がいる間は育ちません。`Grow`を呼んでも、その人が離れるまで待ちます。拠点の中に置くと、なかなか実がつかないことになります。
- ストームの中では、デフォルトでは育ちません（「ストーム内で成長可能」（*Can Grow in Storm*））。
- 育つ回数に上限を付けるには、「無限に再成長」（*Infinite Regrowths*）をオフにして「再成長の上限」（*Maximum Regrowths*）を決めます。`Grow`で育てた分も、この上限に数えられます。
- `Disable`の間は、育つことも、はじけることもありません。

## 宣言
```verse
# Use to create a cactus with healing fruits that can be burst to heal nearby players.
healing_cactus_device<public> := class<concrete><final>(creative_device_base):
    # Triggers when the plant grows.
    GrowEvent<public>:listenable(tuple()) = external {}

    # Triggers when the plant bursts, passing in the triggering `agent`.
    BurstEvent<public>:listenable(?agent) = external {}

    # Enables the device to allow interaction and let it grow.
    Enable<public>():void = external {}

    # Disables the device to prevent interaction and growth.
    Disable<public>():void = external {}

    # Grows the plant if the device is enabled. If `Infinite Regrowths` is `false`, this is limited by `Maximum Regrowths`.
    # If someone is too close, the plant won't grow until they move away.
    Grow<public>():void = external {}

    # Burst the plant if the device is enabled, passing in the triggering `agent`.
    # If there is no triggering `agent`, players will only be healed if `Heal Targets` is set to `Everyone`.
    Burst<public>(Agent:agent):void = external {}

    # Burst the plant if the device is enabled, passing in the triggering `agent`.
    # If there is no triggering `agent`, players will only be healed if `Heal Targets` is set to `Everyone`.
    Burst<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `GrowEvent` | `listenable(tuple())` | 実がついたときに届く。 |
| `BurstEvent` | `listenable(?agent)` | 実がはじけたときに届く。きっかけの人がいれば渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。育つようになり、触れられる。 |
| `Disable` | 無効にする。育たず、触れられない。 |
| `Grow` | 育てる。近くに人がいると、離れるまで育たない。 |
| `Burst` | 実をはじけさせる。きっかけの人を渡せる。 |
