# playable.Stop

> 要約: 一時停止して最初の状態へ戻す（StopEvent に Explicit を送る）。再生中でなければ何もしない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Pause, and reset to the initial state.
# Should pass the `Explicit` reason to the `StopEvent`.
# Should do nothing if `not IsPlaying`.
Stop<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Play 前に Stop → Play → 0.2 秒 → Stop（状態・秒数・イベント）` → `stopBeforePlay(ev play=0 pause=0 resume=0 stop=[]) afterStop(playing=false paused=false sec=0.000000) ev play=1 pause=0 resume=0 stop=[Explicit;]`
- 片側だけ確認（v44.00 実機）: `EndSeconds 0.3 の timer を Play → 0.5 秒（自然に終わったときの StopEvent）` → `end0.3s (playing=false paused=false sec=0.300000) ev play=1 pause=0 resume=0 stop=[Finished;]`

## 例
```verse
using { /Verse.org/Simulation }

Control(Target:playable):void =
    # 停止
    Target.Stop()
```
