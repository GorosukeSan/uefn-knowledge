# timer_device.StartForAll

> 要約: 全員のタイマーを始める。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Starts the timer for all `agent`s.
StartForAll<public>(Agent:agent):void = external {}

# Starts the timer for all `agent`s.
StartForAll<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `StartForAll → 0.5 秒後の GetActiveDuration` → `after0.5s=9.499083`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

startforall_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.StartForAll()
```
