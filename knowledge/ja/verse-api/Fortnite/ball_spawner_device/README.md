# ball_spawner_device

> 要約: さまざまな種類のボールをスポーンするデバイス。スポーンしたボールに関する HUD 要素も制御できる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to spawn various types of balls. Can be used to control HUD elements related to the spawned balls.
ball_spawner_device<public> := class<concrete><final>(creative_device_base):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [ShowHUD](ShowHUD.md) | Shows the floating HUD Icons to players, if these have been configured by the device. |
| [HideHUD](HideHUD.md) | Hides the floating HUD Icons from players, if these have been configured by the device. |
