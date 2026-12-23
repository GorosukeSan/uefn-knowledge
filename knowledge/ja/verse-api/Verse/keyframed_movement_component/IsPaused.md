# keyframed_movement_component.IsPaused

> 要約: 一時停止中なら成功。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# Is the animation paused?
IsPaused<native><public>()<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `1 秒の移動: Play 前 → 再生中 → Pause → Play → Stop` → `beforePlay=false playing=false afterPause=true afterResume=false afterStop=false`

## 仕様
- `Play` で再開すると `bPlaying` が真になり、偽に戻る（UEFN 実機の記録: `afterPause=true afterResume=false afterStop=false`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# 一時停止中なら再開する
ResumeIfPaused(Mover:keyframed_movement_component):void =
    if (Mover.IsPaused[]):
        Mover.Play()
```
