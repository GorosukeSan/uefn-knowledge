# timer_device.ResetForAll

> 要約: 全員のタイマーを最初の時間に戻す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets the timer back to its base time and stops it for all `agent`s.
ResetForAll<public>(Agent:agent):void = external {}

# Resets the timer back to its base time and stops it for all `agent`s.
ResetForAll<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Start → 0.5 秒 → ResetForAll` → `running=9.499107 afterResetForAll=60.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

resetforall_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.StartForAll()
        Sleep(1.0)
        Device.ResetForAll()
```
