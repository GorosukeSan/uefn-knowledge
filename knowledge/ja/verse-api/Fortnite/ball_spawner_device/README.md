# ball_spawner_device

> 要約: さまざまな種類のボールをスポーンするデバイス。スポーンしたボールに関する HUD 要素も制御できる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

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
| 関数 | digest の説明 |
| --- | --- |
| [ShowHUD](ShowHUD.md) | Shows the floating HUD Icons to players, if these have been configured by the device. |
| [HideHUD](HideHUD.md) | Hides the floating HUD Icons from players, if these have been configured by the device. |

## 実機での挙動
<!-- CHK:BEGIN -->
