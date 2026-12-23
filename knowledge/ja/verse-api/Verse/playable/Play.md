# playable.Play

> 要約: 最初の状態から更新を始める（再生中に呼ぶと最初からやり直す）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Begin updating from the starting state. Subsequent calls to Play() should restart.
Play<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `timer で Play → 0.3 秒 → もう一度 Play（秒数が戻るか）` → `before(playing=false paused=false) after0.3s(playing=true paused=false sec=0.301000) replay(sec=0.000000) ev play=1 pause=0 resume=0 stop=[Explicit;]`

## 例
```verse
using { /Verse.org/Simulation }

Control(Target:playable):void =
    # 再生
    Target.Play()
```
