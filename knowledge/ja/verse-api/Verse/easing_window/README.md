# easing_window

> 要約: イージング関数と相対的な時間窓を組み合わせた構造体。`Easing` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# An easing function combined with a relative time window
easing_window<native><public> := struct<concrete>:
    # Easing function to apply
    (/Verse.org/SceneGraph/easing_window:)Easing<native>:type {_(:float)<reads>:float} = external {}

    @editable
    # Duration of the easing window in seconds
    Duration<native>:float = external {}

    @editable
    # Offset of the easing window in seconds
    # The offset allows the window to be moved later or earlier relative to the easing modifier’s internal timeline.
    # For example, moving the ease-in window later (ie +Offset) would cause the blend to happen later - ie delay it.
    # For -ve offsets to ease-in and +ve offsets to ease-out, this has the effect of allowing ‘frozen’ states of targets
    # to be observed (for time-varying targets).
    Offset<native>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Easing` | `(/Verse.org/SceneGraph/easing_window:)Easing<native>:type {_(:float)<reads>:float} = external {}` | Easing function to apply |
| `Duration` `@editable` | `Duration<native>:float = external {}` | Duration of the easing window in seconds |
| `Offset` `@editable` | `Offset<native>:float = external {}` | Offset of the easing window in seconds The offset allows the window to be moved later or earlier relative to the easing modifier’s internal timeline. For exampl |

## 注意点
- 実験的（`@experimental`）な機能。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse/Easing }

Slow():easing_window =
    easing_window{Easing := EaseIn, Duration := 0.8, Offset := 0.1}
```
