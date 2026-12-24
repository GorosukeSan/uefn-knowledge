# damage_amplifier_powerup_device

> 要約: 拾った人の与えるダメージを、しばらくの間だけ何倍かにするパワーアップです。使っている武器の種類は問いません。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
取り合いになる強化アイテムや、負けているチームへの助けに使います。特定の武器だけを強くすることはできません。

出す・消す、効果の時間、コードから直接付ける、といった共通の使い方は[powerup_device](../powerup_device/README.md)にまとめてあります。このページでは倍率だけを説明します。

## 使い方
祭壇を使うたびに、倍率が0.5ずつ上がっていきます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

power_altar_device := class(creative_device):

    @editable
    AltarButton:button_device = button_device{}

    @editable
    DamageBoost:damage_amplifier_powerup_device = damage_amplifier_powerup_device{}

    OnBegin<override>()<suspends>:void =
        DamageBoost.SetMagnitude(1.5)
        DamageBoost.SetDuration(20.0)
        loop:
            Agent := AltarButton.InteractedWithEvent.Await()
            DamageBoost.Pickup(Agent)
            # 次の人は、もう少し強くなる
            DamageBoost.SetMagnitude(DamageBoost.GetMagnitude() + 0.5)
```

このデバイスは、置いたままだとゲームの開始時に島にも現れ、触れた人が直接拾えます。コードからだけ渡すなら、プレイヤーの手が届かない場所に置きます。

`SetMagnitude`に入れるのはダメージの倍率で、`2.0`なら2倍です。元の設定は、2倍で3秒でした（v44.00）。デバイスの上限を超える値は上限に収まり、負の数を入れると0になりました（v44.00）。

倍率を変えても、すでに付いている人の効果は変わりません。例のように、先に`SetMagnitude`、次に`Pickup`の順で呼びます。

## 宣言
```verse
# Used to amplify an `agent`'s damage temporarily. This applies to any weapon the `agent` is using at the time of the powerup.
damage_amplifier_powerup_device<public> := class<concrete><final>(powerup_device):
    # Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device.
    # Will not apply to any currently applied effects.
    # For the Damage Amplifier Powerup, this is the damage multiplier.
    SetMagnitude<public>(Magnitude:float):void = external {}

    # Returns the current *Magnitude* for the powerup.
    # For the Damage Amplifier Powerup, this is the damage multiplier.
    GetMagnitude<public>()<transacts>:float = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetMagnitude` | ダメージの倍率を決める。デバイスの上限と下限に収まり、付いている効果には反映されない。 |
| `GetMagnitude` | ダメージの倍率を返す。 |

## 関連
- [powerup_device](../powerup_device/README.md)
