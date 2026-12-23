# timer_device.ClearPersistenceDataForAll

> 要約: すべての `agent` について、このデバイスの保存データを消去する。`Agent` を渡さないオーバーロードもある。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Clears this device's saved data for all `agent`s.
ClearPersistenceDataForAll<public>(Agent:agent):void = external {}

# Clears this device's saved data for all `agent`s.
ClearPersistenceDataForAll<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

clearpersistencedataforall_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.ClearPersistenceDataForAll()
```
