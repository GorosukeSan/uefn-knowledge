# pulse_trigger_device.GetLoopCount

> 要約: パルスが終了するまでに完了する合計回数を返す。`0` は無期限に続くことを表す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the total number of times this pulse will complete before ending.
# `0` indicates the pulse will continue indefinitely.
GetLoopCount<public>()<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetLoopCount` → `1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getloopcount_example := class(creative_device):
    @editable
    Device:pulse_trigger_device = pulse_trigger_device{}

    OnBegin<override>()<suspends>:void =
        Print("ループ回数 {Device.GetLoopCount()}（0 は無期限）")
```
