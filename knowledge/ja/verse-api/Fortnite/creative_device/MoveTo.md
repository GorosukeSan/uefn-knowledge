# creative_device.MoveTo

> 要約: デバイスを、指定した秒数をかけて目的地まで動かします。着くまで待ち、着けたかどうかを返します。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
上下するエレベーターの目印や、決まった道を往復する仕掛けのように、動いている途中も見せたいときに使います。途中が要らないなら、すぐに移る`TeleportTo[]`の方が簡単です。

## 使い方
`MoveTo`は`<suspends>`なので、`OnBegin`の中か、`spawn`した関数の中で呼びます。次の行へ進むのは移動が終わってからです。そのため、上へ動かす行と下へ動かす行を並べるだけで、往復になります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

lift_marker_device := class(creative_device):

    @editable
    LiftHeight:float = 300.0

    @editable
    TravelSeconds:float = 2.0

    OnBegin<override>()<suspends>:void =
        Bottom := GetGlobalTransform()
        Top := transform:
            Translation := Bottom.Translation + vector3{Forward := 0.0, Left := 0.0, Up := LiftHeight}
            Rotation := Bottom.Rotation
            Scale := Bottom.Scale
        loop:
            ReachedTop := TravelTo(Top)
            if (not ReachedTop?):
                break
            ReachedBottom := TravelTo(Bottom)
            if (not ReachedBottom?):
                break
        Print("目的地に着けないので止めた")

    # 着いたら true
    TravelTo(Destination:transform)<suspends>:logic =
        case (MoveTo(Destination, TravelSeconds)):
            move_to_result.DestinationReached => true
            move_to_result.WillNotReachDestination => false
```

結果は`move_to_result`で返ります。`WillNotReachDestination`は「目的地に着けない」という意味で、理由はUEFNのログに出ます。この例では、着けなかったら往復をやめています。結果を先に変数で受けているのは、`<suspends>`の関数を`if`の条件に書けないからです。

上と下の位置は、最初に1回だけ計算しています。毎回「今の位置から300cm上」と計算すると、途中で止まったときに基準がずれていきます。回転とスケールも元の値を渡さないと、移動と一緒に変わってしまいます。

## 動きと注意点
- v44.00で0.5秒かけて100cm動かすと、`DestinationReached`が返り、位置もちょうど100cm変わっていました。
- 動いている間にほかの処理もしたい場合は、`spawn`するか`sync`で並べます。そのまま呼ぶと、着くまで後ろの行は待たされます。
- このデバイスでアニメーションを再生していると、`MoveTo`を呼んだ時点で止まり、`AnimationNotSet`の状態になります。
- 目的地の`transform`は2つの型で渡せます。`GetGlobalTransform`から作るなら`/Verse.org/SpatialMath`、`GetTransform`から作るなら`/UnrealEngine.com/Temporary/SpatialMath`です。前者はv40.00以降にアップロードしたプロジェクトで使えます。

## 宣言
```verse
# Moves the `creative_device` to the specified `Position` and `Rotation` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
MoveTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

# Moves the `creative_device` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
MoveTo<public>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}

@available {MinUploadedAtFNVersion := 4000}
# Moves the `creative_device` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
MoveTo<public>(Transform:(/Verse.org/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}
```
