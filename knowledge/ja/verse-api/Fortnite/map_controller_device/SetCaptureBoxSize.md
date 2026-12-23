# map_controller_device.SetCaptureBoxSize

> 要約: *Capture Box Size*（メートル）を設定する。マップのキャプチャ画像と起動トリガーの両方に使う領域の縦横の長さ。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Capture Box Size* (in meters).
# *Capture Box Size* refers to the length and width of the area used for both the map capture image as well as the activation trigger.
# Value is clamped between `25.0` and `2500.0` meters.
SetCaptureBoxSize<public>(Size:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `（置いた装置で取り直し）GetCaptureBoxSize → Set(5000)・(-10)・(0) → 読み返し → 戻す → Activate(P) → Deactivate(P) → Disable → Enable` → `default=51.200000 set5000=2500.000000 setNeg=25.000000 set0=25.000000`

## 注意点
- 値は`25.0`から`2500.0`メートルの範囲に収められる。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setcaptureboxsize_example := class(creative_device):
    @editable
    Device:map_controller_device = map_controller_device{}

    OnBegin<override>()<suspends>:void =
        # 25〜2500 m の範囲に丸められる。
        Device.SetCaptureBoxSize(500.0)
```
