# health_powerup_device

> 要約: 拾った人の体力やシールドを回復するパワーアップです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
戦う場所に置く回復アイテムに使います。そばにいる間ずっと回復させたいなら[campfire_device](../campfire_device/README.md)です。

出す・消す、効果の時間、コードから直接付ける、といった共通の使い方は[powerup_device](../powerup_device/README.md)にあります。

## 使い方
拾われてから20秒後に、同じ場所へ出し直します。長引くほど苦しくなるように、出し直すたびに回復量を減らします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

shrinking_heal_device := class(creative_device):

    @editable
    HealthPack:health_powerup_device = health_powerup_device{}

    @editable
    RespawnSeconds:float = 20.0

    OnBegin<override>()<suspends>:void =
        HealthPack.SetMagnitude(100.0)
        HealthPack.Spawn()
        loop:
            HealthPack.ItemPickedUpEvent.Await()
            Sleep(RespawnSeconds)
            # 20 より少なくはしない
            HealthPack.SetMagnitude(Max(20.0, HealthPack.GetMagnitude() - 20.0))
            HealthPack.Spawn()
```

詳細パネルの「リスポーン」（*Respawn*）は、デフォルトではオンで、拾われてから15秒で自動的に出直します。出し直す時間と回復量をコードで決めるときは、オフにしておきます。

`SetMagnitude`に入れるのは、体力やシールドの量です。変えた量は、すでに付いている効果には反映されません。

## 宣言
```verse
# Used to regenerate an `agent`'s health and/or shields.
health_powerup_device<public> := class<concrete><final>(powerup_device):
    # Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device.
    # Will not apply to any currently applied effects.
    # For the Health Powerup, this is the amount of health or shield that the powerup will add or remove,
    SetMagnitude<public>(Magnitude:float):void = external {}

    # Returns the current *Magnitude* for the powerup.
    # For the Health Powerup, this is the amount of health or shield that the powerup will add or remove,
    GetMagnitude<public>()<transacts>:float = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetMagnitude` | 体力やシールドを増減する量を決める。デバイスの上限と下限に収まり、付いている効果には反映されない。 |
| `GetMagnitude` | 体力やシールドを増減する量を返す。 |

## 関連
- [powerup_device](../powerup_device/README.md)
