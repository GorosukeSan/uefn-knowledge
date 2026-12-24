# debug_draw_duration_policy

> 要約: [debug_draw](../debug_draw/README.md)で描いた物を、いつまで残すかの指定です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/Diagnostics`

## 使い方
`?DrawDurationPolicy`に渡します。何を見たいかで選びます。

- 動いている物の位置を毎フレーム描き直すなら`SingleFrame`
- 当たった場所のような、一瞬の出来事を確かめるなら`FiniteDuration`
- 範囲や経路のような、動かない物なら`Persistent`

次の例は、当たった場所に2秒だけ点を残します。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SpatialMath }

hit_channel := class(debug_draw_channel){}

MarkHit(Position:vector3):void =
    Drawer := debug_draw{Channel := hit_channel}
    Drawer.DrawPoint(Position, ?Thickness := 10.0, ?DrawDurationPolicy := debug_draw_duration_policy.FiniteDuration, ?Duration := 2.0)
```

`FiniteDuration`のときは、秒数を`?Duration`で一緒に渡します。

## 宣言
```verse
# Enumerated presets for policies describing a desired draw duration.
debug_draw_duration_policy<native><public> := enum:
    SingleFrame
    FiniteDuration
    Persistent
```

## 値
| 値 | 意味 |
| --- | --- |
| `SingleFrame` | 1フレームだけ |
| `FiniteDuration` | `?Duration`の秒数だけ |
| `Persistent` | 消すまでずっと |

## 関連
- [debug_draw](../debug_draw/README.md)
