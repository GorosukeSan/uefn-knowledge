# debug_draw

> 要約: 画面にデバッグ用の図形を描画するクラス。描画チャンネル `Channel` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/Diagnostics`

## 宣言
```verse
# debug draw class to draw debug shapes on screen.
debug_draw<native><public> := class:
    # Channel will be used to clear specific debug draw.
    Channel<native><public>:subtype(debug_draw_channel) = external {}

    # Show Debug Draw for the channel for all users.
    ShowChannel<native><public>()<transacts>:void

    # Hide Debug Draw for the channel for all users.
    HideChannel<native><public>()<transacts>:void

    # Clears all debug draw for the channel.
    ClearChannel<native><public>()<transacts>:void

    # Clears all debug draw from this debug_draw instance.
    Clear<native><public>()<transacts>:void

    # Draws a sphere at the named location, and using the provided draw parameters.
    DrawSphere<native><public>(Center:(/Verse.org/SpatialMath:)vector3, ?Radius:float = external {}, ?Color:color = external {}, ?NumSegments:int = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

    # Draws a sphere at the named location, and using the provided draw parameters.
    DrawSphere<public>(Center:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?Radius:float = external {}, ?Color:color = external {}, ?NumSegments:int = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}

    # Draws a box at the named location, and using the provided draw parameters
    DrawBox<native><public>(Center:(/Verse.org/SpatialMath:)vector3, Rotation:(/Verse.org/SpatialMath:)rotation, ?Extent:(/Verse.org/SpatialMath:)vector3 = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

    # Draws a box at the named location, and using the provided draw parameters
    DrawBox<public>(Center:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, ?Extent:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}

    # Draws a capsule at the named location, and using the provided draw parameters.
    DrawCapsule<native><public>(Center:(/Verse.org/SpatialMath:)vector3, Rotation:(/Verse.org/SpatialMath:)rotation, ?Height:float = external {}, ?Radius:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

    # Draws a capsule at the named location, and using the provided draw parameters.
    DrawCapsule<public>(Center:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, ?Height:float = external {}, ?Radius:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}

    # Draws a cone at the named location, and using the provided draw parameters.
    DrawCone<native><public>(Origin:(/Verse.org/SpatialMath:)vector3, Direction:(/Verse.org/SpatialMath:)vector3, ?Height:float = external {}, ?NumSides:int = external {}, ?AngleWidthRadians:float = external {}, ?AngleHeightRadians:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

    # Draws a cone at the named location, and using the provided draw parameters.
    DrawCone<public>(Origin:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Direction:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?Height:float = external {}, ?NumSides:int = external {}, ?AngleWidthRadians:float = external {}, ?AngleHeightRadians:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}

    # Draws a cylinder at the named location, and using the provided draw parameters.
    DrawCylinder<native><public>(Start:(/Verse.org/SpatialMath:)vector3, End:(/Verse.org/SpatialMath:)vector3, ?NumSegments:int = external {}, ?Radius:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

    # Draws a cylinder at the named location, and using the provided draw parameters.
    DrawCylinder<public>(Start:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, End:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?NumSegments:int = external {}, ?Radius:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}

    # Draws a line from Start to End locations, and using the provided draw parameters.
    DrawLine<native><public>(Start:(/Verse.org/SpatialMath:)vector3, End:(/Verse.org/SpatialMath:)vector3, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

    # Draws a line from Start to End locations, and using the provided draw parameters.
    DrawLine<public>(Start:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, End:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}

    # Draws a point at the named location, and using the provided draw parameters.
    DrawPoint<native><public>(Position:(/Verse.org/SpatialMath:)vector3, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

    # Draws a point at the named location, and using the provided draw parameters.
    DrawPoint<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}

    # Draws an arrow pointing from Start to End locations, and using the provided draw parameters.
    DrawArrow<native><public>(Start:(/Verse.org/SpatialMath:)vector3, End:(/Verse.org/SpatialMath:)vector3, ?ArrowSize:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

    # Draws an arrow pointing from Start to End locations, and using the provided draw parameters.
    DrawArrow<public>(Start:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, End:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?ArrowSize:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}

    # Draws a 3D text using the provided draw parameters.
    DrawText<native><public>(Text:string, Position:(/Verse.org/SpatialMath:)vector3, ?Color:color = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {}, ?FontScale:float = external {}, ?DrawDropShadow:logic = external {})<transacts>:void

    # Draws a 3D text using the provided draw parameters.
    DrawText<public>(Text:string, Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?Color:color = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {}, ?FontScale:float = external {}, ?DrawDropShadow:logic = external {})<transacts>:void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Channel` | `Channel<native><public>:subtype(debug_draw_channel) = external {}` | 特定のデバッグ描画だけを消すときに使うチャンネル。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `ShowChannel` | 隠したチャンネルの描画を再び見せる。 |
| `HideChannel` | そのチャンネルの描画を隠す（描いたものは消えない）。 |
| `ClearChannel` | そのチャンネルの描画をすべて消す。 |
| `Clear` | この debug_draw で描いたものを消す。 |
| `DrawSphere` | デバッグ用の図形を描く（チャンネルごとに表示・消去できる）。公開した島では描かれない。 |
| `DrawBox` | 回転付きの箱を描く（Extent は半分の大きさ）。 |
| `DrawCapsule` | カプセルを描く。 |
| `DrawCone` | 円錐を描く（原点・向き・高さ・角度）。 |
| `DrawCylinder` | 2 点を結ぶ円柱を描く。 |
| `DrawLine` | 2 点の間に線を描く（Verse.org と旧来の SpatialMath の vector3 の両方を受け取る）。 |
| `DrawPoint` | 点を描く。 |
| `DrawArrow` | 矢印を描く。 |
| `DrawText` | 3D 空間の位置に文字を描く。 |
