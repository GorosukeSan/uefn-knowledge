# playable.Pause

> 要約: 更新を一時停止する（一時停止中に呼んでも何もしない）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Pause updating. Calling Pause() when IsPaused = true should do nothing.
Pause<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Play → 0.2 秒 → Pause を 2 回 → 0.3 秒後の秒数` → `paused(playing=true paused=true) secAtPause=0.201000 sec0.3sLater=0.201000 ev play=1 pause=1 resume=0 stop=[Explicit;]`

## 例
```verse
using { /Verse.org/Simulation }

Control(Target:playable):void =
    # 一時停止
    Target.Pause()
```
