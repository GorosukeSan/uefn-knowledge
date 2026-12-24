# debug_draw

> 要約: レベルの中に、線、球、箱、矢印、文字などを描く、開発用のクラスです。見えない範囲や、NPCの行き先を目で確かめるときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/Diagnostics`

## 使い方
次の例は、巡回する地点を順番に矢印で結びます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Colors }
using { /Verse.org/SpatialMath }

route_channel := class(debug_draw_channel){}

ShowRoute(Points:[]vector3):void =
    Drawer := debug_draw{Channel := route_channel}
    Drawer.ClearChannel()
    for (Index -> Point : Points):
        Drawer.DrawSphere(Point, ?Radius := 20.0, ?DrawDurationPolicy := debug_draw_duration_policy.Persistent)
        if (Next := Points[Index + 1]):
            Drawer.DrawArrow(Point, Next, ?Color := NamedColors.Yellow, ?DrawDurationPolicy := debug_draw_duration_policy.Persistent)
```

描いた物は、[debug_draw_duration_policy](../debug_draw_duration_policy/README.md)で決めた間だけ残ります。ずっと残す設定で何度も描くと重なっていくので、描き直す前に`ClearChannel()`で消しています。

## 動きと注意点
### チャンネルで分ける
チャンネルは、描いた物の仲間分けです。`debug_draw_channel`を継承したクラスを、「経路」「当たり判定」のように用途ごとに作っておくと、片方だけを隠したり消したりできます。

- `HideChannel()`と`ShowChannel()`は、全員の画面で、そのチャンネルを隠す・出す
- `ClearChannel()`は、そのチャンネルに描いた物を全部消す
- `Clear()`は、この`debug_draw`で描いた物だけを消す

### 座標の型
位置には、`/Verse.org/SpatialMath`と`/UnrealEngine.com/Temporary/SpatialMath`のどちらの`vector3`も渡せます。

### 描けないとき
UEFNの島の設定（IslandSettings）で「Debug」と「Verse Debug Draw」を有効にします。描いた物が見えるのは編集セッションの中だけで、公開した島やUEFNのビューポートには出ません。この設定は人ごとなので、一緒に試す人にも有効にしてもらいます。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Channel` | `subtype(debug_draw_channel)` | 描いた物を入れるチャンネル |

## 関数
| 関数 | 説明 |
| --- | --- |
| `DrawPoint` | 点を描く |
| `DrawLine` | 2点を結ぶ線を描く |
| `DrawArrow` | 始点から終点への矢印を描く |
| `DrawSphere` | 球を描く |
| `DrawBox` | 箱を描く |
| `DrawCapsule` | カプセルを描く |
| `DrawCylinder` | 円柱を描く |
| `DrawCone` | 円すいを描く |
| `DrawText` | レベルの中に文字を描く |
| `ShowChannel` | チャンネルを全員に見せる |
| `HideChannel` | チャンネルを全員から隠す |
| `ClearChannel` | チャンネルに描いた物を消す |
| `Clear` | この`debug_draw`で描いた物を消す |

## 関連
- [debug_draw_duration_policy](../debug_draw_duration_policy/README.md)
- [log](../log/README.md)
- [公式ドキュメント: デバッグ描画](https://dev.epicgames.com/documentation/en-us/uefn/debug-your-game-with-debug-draw-in-verse)
