# debug_draw.DrawSphere

> 要約: デバッグ用の図形を描く（チャンネルごとに表示・消去できる）。公開した島では描かれない（ digest の説明・未検証）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/Diagnostics`

## 宣言
```verse
# Draws a sphere at the named location, and using the provided draw parameters.
DrawSphere<native><public>(Center:(/Verse.org/SpatialMath:)vector3, ?Radius:float = external {}, ?Color:color = external {}, ?NumSegments:int = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

# Draws a sphere at the named location, and using the provided draw parameters.
DrawSphere<public>(Center:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?Radius:float = external {}, ?Color:color = external {}, ?NumSegments:int = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `debug_draw の DrawSphere / Line / Text / Box / Arrow と Hide / Show / ClearChannel / Clear を順に呼ぶ` → `no error`

## 例
```verse
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SpatialMath }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

my_channel := class(debug_draw_channel){}


Run():void =
    Draw := debug_draw{Channel := my_channel}
    # 半径 100 の球を 5 秒だけ描く
    Draw.DrawSphere(vector3{Forward := 0.0, Left := 0.0, Up := 100.0}, ?Radius := 100.0, ?DrawDurationPolicy := debug_draw_duration_policy.FiniteDuration, ?Duration := 5.0)
```
