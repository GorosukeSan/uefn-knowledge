# showable

> 要約: `Show`という変数1つで、見せたり隠したりできる物のインターフェースです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
v44.10のFortniteでは、乗り物の[fort_vehicle](../../Fortnite/fort_vehicle/README.md)と、サイドキックの[equipped_sidekick_component](../../Fortnite/equipped_sidekick_component/README.md)が実装しています。関数ではなく変数なので、`set`で書き換えます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# 演出の間だけ隠す。途中で取り消されても必ず戻す
HideFor(Target:showable, Seconds:float)<suspends>:void =
    set Target.Show = false
    defer:
        set Target.Show = true
    Sleep(Seconds)
```

同じ物に重ねて呼ぶと、先に終わった方が表示に戻します。

Scene Graphのメッシュは、この型ではありません。`mesh_component`の`Visible`で切り替えます。

## 宣言
```verse
# Implemented by classes whose instances can change visibility to be shown or hidden.
showable<native><public> := interface:
    # Set this value to hide or show the class.
    var Show<public>:logic
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Show` | `logic` | `true`で見せ、`false`で隠す |
