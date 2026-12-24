# ball_spawner_device

> 要約: 転がしたり蹴ったりできるボールを出すデバイスです。Verseでできるのは、ボールの位置を示すHUDアイコンの表示と非表示だけです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
サッカーのような球技や、ボールを運ぶパズルに使います。ボールの大きさや重さ、跳ね方は設定で決めます。Verseで受け取れるイベントが無いので、ゴールに入ったことはボールの側からは分かりません。自分でボールの位置を調べたい場合は、このデバイスではなく、物理を付けた[creative_prop](../creative_prop/README.md)で作ります。

## 使い方
次の例は、ボタンで試合を始め、終わるまでの間だけボールの位置を画面に出します。

`ShowHUD`と`HideHUD`は、設定でHUDアイコンを用意したときだけ働きます。デフォルトの「HUDアイコン」（*HUD Icon*）はオフなので、呼ぶ前にオンにしておきます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

ball_match_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    Ball:ball_spawner_device = ball_spawner_device{}

    @editable
    MatchSeconds:float = 180.0

    OnBegin<override>()<suspends>:void =
        # 始まるまでは隠しておく
        Ball.HideHUD()
        loop:
            StartButton.InteractedWithEvent.Await()
            Ball.ShowHUD()
            Sleep(MatchSeconds)
            # 試合が終わったら隠す
            Ball.HideHUD()
```

アイコンが見えるのは、デフォルトでは20メートル以内で、間に壁が無いときだけです。広いコートでは、「HUDアイコンが非表示になる距離」（*Hide HUD Icon at*）を延ばし、「視界を必要とする」（*Requires Line of Sight*）をオフにします。

## 宣言
```verse
# Used to spawn various types of balls. Can be used to control HUD elements related to the spawned balls.
ball_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Shows the floating HUD Icons to players, if these have been configured by the device.
    ShowHUD<public>():void = external {}

    # Hides the floating HUD Icons from players, if these have been configured by the device.
    HideHUD<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `ShowHUD` | ボールの位置を示すHUDアイコンを出す。設定でアイコンを有効にしておく。 |
| `HideHUD` | HUDアイコンを隠す。 |
