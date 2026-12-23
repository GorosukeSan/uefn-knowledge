# player_counter_device.TransmitForAllCounted

> 要約: 数えている agent ごとに CountedEvent を出し直す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Triggers `CountedEvent` for all `agent`s currently being counted.
TransmitForAllCounted<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Register(P) → CountedEvent を購読して TransmitForAllCounted` → `countedEvents=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

transmitforallcounted_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        # 数えている人ごとに CountedEvent を出し直す。
        Device.TransmitForAllCounted()
```
