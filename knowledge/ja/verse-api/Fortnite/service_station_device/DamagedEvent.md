# service_station_device.DamagedEvent

> 要約: `damageable` オブジェクトにダメージが与えられたときに通知されるイベント。`damage_result` を送る。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Signaled when damage is applied to the `damageable` object.
DamagedEvent<override>():listenable(damage_result) = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

damagedevent_example := class(creative_device):
    @editable
    Device:service_station_device = service_station_device{}

    OnBegin<override>()<suspends>:void =
        Device.DamagedEvent().Subscribe(OnDamaged)

    OnDamaged(Result:damage_result):void =
        Print("サービスステーションがダメージを受けた")
```
