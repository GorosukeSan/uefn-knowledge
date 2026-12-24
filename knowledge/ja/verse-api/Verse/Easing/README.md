# Easing

> 要約: 0から1へ進む時間を、加速や減速の付いた0から1へ変えるイージング関数の集まりです。自分で毎フレーム動かす物に、緩急を付けられます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse/Easing`

## 使いどころ
色やUIの位置、行きすぎてから戻る動きなど、[keyframed_movement_component](../keyframed_movement_component/README.md)に任せられない値を自分で動かすときに使います。`entity`の位置を動かすだけなら、同じ曲線を`keyframed_movement_delta`の`Easing`に渡すほうが簡単です。

この関数はどれも実験的機能（`@experimental`）で、公開する島では使えません。公開する島では、同じ曲線のクラスの`Evaluate`で代わりができます（下の表）。

## 使い方
出てくるときに、少し大きくなりすぎてから元の大きさに落ち着くアイテムの例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }
using { /Verse.org/Verse/Easing }

pop_in_component<public> := class<final_super>(component):

    @editable
    GrowSeconds:float = 0.4

    OnSimulate<override>()<suspends>:void =
        # 二つ目の値が1を超えるので、途中で行きすぎる
        Curve := CubicBezier(0.34, 1.56, 0.64, 1.0)
        FullSize := Entity.GetLocalTransform()
        StartTime := GetSimulationElapsedTime()
        var Progress:float = 0.0
        loop:
            set Progress = Min(1.0, (GetSimulationElapsedTime() - StartTime) / GrowSeconds)
            NewTransform := transform:
                Translation := FullSize.Translation
                Rotation := FullSize.Rotation
                Scale := FullSize.Scale * Curve(Progress)
            Entity.SetLocalTransform(NewTransform)
            if (Progress >= 1.0):
                break
            Sleep(0.0)
```

曲線に入れる前に、時間を`Min`で1までに止めています。最後の回でちょうど1を渡せるので、元の大きさにぴったり落ち着きます。

### 曲線の選び方
数字は、半分の時間がたったときにどこまで進んでいるかです（v44.00）。

| 関数 | 0.5のとき | 向いている動き | 公開する島での代わり |
| --- | --- | --- | --- |
| `Linear` | 0.50 | ベルトコンベア、時計の針 | [linear_easing_function](../linear_easing_function/README.md) |
| `EaseIn` | 0.32 | 落ちる物、画面から出ていく物 | [ease_in_…](../ease_in_cubic_bezier_easing_function/README.md) |
| `EaseOut` | 0.68 | 飛び込んできて止まる物 | [ease_out_…](../ease_out_cubic_bezier_easing_function/README.md) |
| `EaseInOut` | 0.50 | 扉やリフトの往復 | [ease_in_out_…](../ease_in_out_cubic_bezier_easing_function/README.md) |
| `Ease` | 0.80 | すぐに反応してほしいUI | [ease_…](../ease_cubic_bezier_easing_function/README.md) |

クラスのほうは、`ease_out_cubic_bezier_easing_function{}.Evaluate(Progress)`のように呼びます。`Evaluate`は`if`の条件の中では呼べません。

### 自分の曲線を作る
`CubicBezier`には、CSSの`cubic-bezier`と同じ四つの値を渡します。Webの曲線作成ツールで形を決めて、その数字を写せます。`CubicBezier(0.42, 0.0, 0.58, 1.0)`は`EaseInOut`と同じ値になりました（v44.00）。

公開する島で自分の曲線を使いたい場合は、用意されたクラスを、制御点を書いて作ります（[cubic_bezier_easing_function](../cubic_bezier_easing_function/README.md)）。

## 動きと注意点
- 0から1の外の時間は渡さないようにします。v44.00では、`Linear`は1.5をそのまま1.5で返し、ほかの曲線は端の値で止まりました。`EaseIn`だけは、1.5で0に戻ったことがあります。
- `CubicBezier`の結果は、時間が0から1の間でも、1を超えたりマイナスになったりします。透明度のように範囲の決まった値に使うときは、結果も範囲に収めます。

## 関数
| 関数 | 説明 |
| --- | --- |
| `Linear(Value:float):float` | 一定の速さ。 |
| `Ease(Value:float):float` | すばやく加速し、長く減速する。 |
| `EaseIn(Value:float):float` | ゆっくり始まる。 |
| `EaseOut(Value:float):float` | ゆっくり終わる。 |
| `EaseInOut(Value:float):float` | 始まりも終わりもゆっくり。 |
| `CubicBezier(X1, Y1, X2, Y2)` | 曲線の関数を作って返す。 |

## 関連
- [扉や足場をなめらかに動かす](../../../uefn/06_Samples/TweenMove.md)
- [イージングの考え方（learn.gorosuke.net）](https://learn.gorosuke.net/verse-math/move/easing/)
