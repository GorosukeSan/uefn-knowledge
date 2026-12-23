# timer.GetSeconds

> 要約: 今の秒数。ReferenceClock の経過 × PlayRate だけ StartSeconds から進む。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Returns the current position of the timer.
# If the timer is stopped or has never played, the value is `StartSeconds`.
GetSeconds<override><final>()<reads>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `PlayRate 2・StartSeconds 10 で Play → 直後と 0.3 秒後` → `rate2 start10: atPlay=10.000000 after0.3s=10.600000`
- 片側だけ確認（v44.00 実機）: `PlayRate -1・StartSeconds 1 で 0.3 秒` → `rateMinus1 start1 after0.3s=0.699000`

## 例
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

getseconds_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        T := timer{ReferenceClock := SecondsSinceEpochClock, EndSeconds := 5.0}
        T.Play()
        Sleep(1.0)
        Print("timer: {T.GetSeconds()}")
```
