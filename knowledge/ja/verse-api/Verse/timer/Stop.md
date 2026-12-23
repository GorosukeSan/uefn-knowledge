# timer.Stop

> 要約: 止めて StartSeconds に戻す。StopEvent に Explicit を出す。再生中でなければ何もしない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Pause, and reset to the initial state.
# Passes the `Explicit` reason to the `StopEvent`.
# Does nothing if `not IsPlaying`.
Stop<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Play 前に Stop → Play 0.2 秒 → Stop（秒数・状態・StopEvent の理由）` → `stopBeforePlay=[] afterStop seconds=0.000000 playing=false paused=false stops=[Explicit]`

## 例
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

stop_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        T := timer{ReferenceClock := SecondsSinceEpochClock, EndSeconds := 5.0}
        T.Play()
        Sleep(1.0)
        # 一時停止して StartSeconds へ戻す
        T.Stop()
        Print("timer: {T.GetSeconds()}")
```
