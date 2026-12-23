# debug_draw.HideChannel

> 要約: そのチャンネルの描画を隠す（描いたものは消えない）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/Diagnostics`

## 宣言
```verse
# Hide Debug Draw for the channel for all users.
HideChannel<native><public>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `描く → HideChannel → 隠したまま描く → ShowChannel` → `no error`

## 例
```verse
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SpatialMath }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

my_channel := class(debug_draw_channel){}


Run():void =
    Draw := debug_draw{Channel := my_channel}
    Draw.HideChannel()
```
