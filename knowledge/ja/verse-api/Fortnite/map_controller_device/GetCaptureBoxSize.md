# map_controller_device.GetCaptureBoxSize

> 要約: *Capture Box Size*（メートル）を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the *Capture Box Size* (in meters).
GetCaptureBoxSize<public>()<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `（置いた装置で取り直し）GetCaptureBoxSize → Set(5000)・(-10)・(0) → 読み返し → 戻す → Activate(P) → Deactivate(P) → Disable → Enable` → `default=51.200000 set5000=2500.000000 setNeg=25.000000 set0=25.000000`
- 片側だけ確認（v44.00 実機）: `GetCaptureBoxSize → Set(5000)・(-10)・(0) → 読み返し → 戻す → Activate(P) → Deactivate(P) → Disable → Enable` → `default=0.000000 set5000=0.000000 setNeg=0.000000 set0=0.000000`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getcaptureboxsize_example := class(creative_device):
    @editable
    Device:map_controller_device = map_controller_device{}

    OnBegin<override>()<suspends>:void =
        Print("キャプチャ範囲 {Device.GetCaptureBoxSize()} m")
```
