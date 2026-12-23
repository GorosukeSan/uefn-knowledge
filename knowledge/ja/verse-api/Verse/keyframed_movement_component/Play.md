# keyframed_movement_component.Play

> 要約: キーフレームの再生を始める（一時停止中なら再開）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# Begin or resume playback.
Play<native><public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Up+100 を 0.5 秒（linear, oneshot）→ 0.25 秒後と 0.85 秒後` → `midUp=53.430854 playingMid=true endUp=100.000000 playingEnd=false`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

OnPlayed():void = {}

Start(Mover:keyframed_movement_component):void =
    Mover.PlayedEvent.Subscribe(OnPlayed)
    if (Mover.HasValidAnimation[]):
        Mover.Play()
```
