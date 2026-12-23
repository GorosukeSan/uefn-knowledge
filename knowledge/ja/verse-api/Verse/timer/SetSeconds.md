# timer.SetSeconds

> 要約: 今の秒数を設定する。再生中ならそこから進む。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Sets the timer's position.
SetSeconds<public>(NewSeconds:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `止まっている timer に SetSeconds(5) → Play して SetSeconds(5) → 0.2 秒` → `setWhileStopped=5.000000 setWhilePlaying+0.2s=5.200000`

## 例
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

setseconds_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        T := timer{ReferenceClock := SecondsSinceEpochClock, EndSeconds := 10.0}
        T.SetSeconds(4.0)
        Print("timer: {T.GetSeconds()}")
```
