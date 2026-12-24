# easing_window

> 要約: アニメーションの始めと終わりを、何秒かけて、どんなイージングでブレンドするかを決める設定です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使い方
`PlaySkeletalAnimation[]`の`EaseInWindow`と`EaseOutWindow`、[easeable](../easeable/README.md)の`EaseOut`に渡します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse/Easing }

# 0.3 秒で手を振り始め、0.8 秒かけて元の姿勢へ戻る
Wave(Actor:entity, Animation:skeletal_animation):void =
    Quick := easing_window{Easing := EaseOut, Duration := 0.3}
    Slow := easing_window{Easing := EaseInOut, Duration := 0.8}
    if (Actor.PlaySkeletalAnimation[Animation, ?EaseInWindow := Quick, ?EaseOutWindow := Slow]):
        Print("手を振った")
    else:
        Print("再生できなかった")
```

立ち姿勢から手を振るアニメーションへ移るような場面で、`Duration`を短くするとキビキビと、長くするとやわらかく切り替わります。

`Offset`は、ブレンドする時間帯を前後にずらす秒数です。始まりの方に正の値を入れると、その分だけ遅れて始まります。始まりに負の値、終わりに正の値を入れると、ポーズが止まって見える時間を作れます。

## 動きと注意点
`@experimental`なので、公開する島では使えません。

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

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Easing` | `type {_(:float)<reads>:float}` | イージングの関数。[Easing](../Easing/README.md)モジュールの物を渡せる |
| `Duration` | `float` | ブレンドの長さ（秒） |
| `Offset` | `float` | ブレンドの開始をずらす秒数 |
