# map_controller_device.SetCaptureBoxSize

> 要約: *Capture Box Size*（メートル）を設定する。マップのキャプチャ画像と起動トリガーの両方に使う領域の縦横の長さ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Capture Box Size* (in meters).
# *Capture Box Size* refers to the length and width of the area used for both the map capture image as well as the activation trigger.
# Value is clamped between `25.0` and `2500.0` meters.
SetCaptureBoxSize<public>(Size:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- 値は`25.0`から`2500.0`メートルの範囲に収められる。
