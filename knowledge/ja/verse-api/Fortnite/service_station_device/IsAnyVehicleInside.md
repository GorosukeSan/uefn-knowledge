# service_station_device.IsAnyVehicleInside

> 要約: サービスステーション内にいずれかの乗り物がいるかを調べる。いれば成功し、いなければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Check if any vehicle is inside the service station.
IsAnyVehicleInside<public>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

isanyvehicleinside_example := class(creative_device):
    @editable
    Device:service_station_device = service_station_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsAnyVehicleInside[]):
            Print("乗り物が中にいる")
        else:
            Print("乗り物はいない")
```
