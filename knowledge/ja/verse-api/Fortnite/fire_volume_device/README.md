# fire_volume_device

> 要約: 範囲の中の物に火が付くかどうかを決め、コードから火を付けたり消したりするデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
燃え広がる倉庫や、火に強い安全地帯に使います。火で人にダメージを与えるのが目的なら、量を決められる[damage_volume_device](../damage_volume_device/README.md)の方が扱いやすいです。

## 使い方
次の例は、警報で倉庫に火が付き、バルブを回すと消えます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

warehouse_fire_device := class(creative_device):

    @editable
    AlarmTrigger:trigger_device = trigger_device{}

    @editable
    Valve:button_device = button_device{}

    @editable
    FireArea:fire_volume_device = fire_volume_device{}

    OnBegin<override>()<suspends>:void =
        loop:
            AlarmTrigger.TriggeredEvent.Await()
            FireArea.Ignite()
            Valve.InteractedWithEvent.Await()
            FireArea.Extinguish()
```

`Ignite`と`Extinguish`が効くのは、デバイスの範囲の中にある物です。デフォルトの範囲は縦・横・高さとも1タイルなので、燃やしたい建物を覆う大きさに広げます。

デフォルトでは、火が付くかどうかは島の設定に従います（「オブジェクトの着火を許可」（*Allow Objects to Ignite*））。島全体では火を使わず、ここだけ燃やしたい場合は「はい」に変えます。反対に「いいえ」にすると、火の付かない範囲になります。

## 宣言
```verse
# Used to specify an area which allows (or prevents) various objects, terrain, or buildings from being set on fire.
fire_volume_device<public> := class<concrete><final>(effect_volume_device):
    # Extinguishes objects inside this device area.
    Extinguish<public>():void = external {}

    # Ignites objects inside this device area.
    Ignite<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Extinguish` | 範囲の中の火を消す。 |
| `Ignite` | 範囲の中の物に火を付ける。 |
