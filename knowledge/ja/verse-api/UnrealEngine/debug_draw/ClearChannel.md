# debug_draw.ClearChannel

> 要約: そのチャンネルの描画をすべて消す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/Diagnostics`

## 宣言
```verse
# Clears all debug draw for the channel.
ClearChannel<native><public>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Persistent で描き、同じチャンネルの別 debug_draw から ClearChannel` → `no error`

## 例
```verse
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SpatialMath }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

my_channel := class(debug_draw_channel){}


Run():void =
    Draw := debug_draw{Channel := my_channel}
    Draw.DrawPoint(vector3{Forward := 0.0, Left := 0.0, Up := 100.0}, ?DrawDurationPolicy := debug_draw_duration_policy.Persistent)
    # このチャンネルの描画だけを消す
    Draw.ClearChannel()
```
