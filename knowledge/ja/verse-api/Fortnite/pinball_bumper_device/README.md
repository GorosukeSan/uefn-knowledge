# pinball_bumper_device

> 要約: 当たった人を弾き飛ばすバンパーです。ダメージや得点も付けられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
ピンボールの台や、通り道をじゃまする障害物に使います。回転して打ち出す板が欲しいなら[pinball_flipper_device](../pinball_flipper_device/README.md)です。

## 使い方
得点（「スコアバリュー」（*Score Value*））や「ダメージ」（*Damage*）はデバイスの設定で付けます。デフォルトでは、どちらもありません。次の例は、それとは別に、3回当たるとバンパーが10秒休み、奥の通路へ抜けられるようにします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

tired_bumper_device := class(creative_device):

    @editable
    Bumper:pinball_bumper_device = pinball_bumper_device{}

    @editable
    HitCount:int = 3

    @editable
    RestSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        loop:
            for (Index := 1..HitCount):
                Bumper.ActivatedEvent.Await()
            Bumper.Disable()
            Sleep(RestSeconds)
            Bumper.Enable()
```

`Activate()`は、当たっていなくてもコードから作動させる関数です。フリッパーの`Activate`と違って、誰が作動させたかは渡しません。

## 宣言
```verse
# A triggered bumper that can knock players back, damage them, and award points.
pinball_bumper_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is activated by an `agent`.
    # Sends the `agent` that activated this device.
    ActivatedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates this device.
    Activate<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ActivatedEvent` | `listenable(agent)` | 作動させた人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Activate` | コードから作動させる。 |
