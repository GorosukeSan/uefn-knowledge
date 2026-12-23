# playable.Resume

> 要約: 一時停止から更新を再開する（一時停止中でなければ何もしない）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Resume updating. Calling Resume() when IsPaused = false should do nothing.
Resume<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Play 前に Resume → Play → Pause → Resume → 0.2 秒後` → `resumeBeforePlay(playing=false paused=false) secAtPause=0.200000 after0.2sResume=0.401000 (playing=true paused=false) ev play=1 pause=1 resume=1 stop=[Explicit;]`

## 例
```verse
using { /Verse.org/Simulation }

Control(Target:playable):void =
    # 再開
    Target.Resume()
```
