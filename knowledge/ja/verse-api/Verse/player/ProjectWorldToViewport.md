# player.ProjectWorldToViewport

> 要約: ワールドの点が、その人の画面のどこに見えるかを返します。狙っている物に一番近い目標を選ぶ、離れた目標にUIの印を重ねる、といったときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation`

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }

# 狙っている点に、画面の上で一番近い目標を返す
FindTargetNearAim<public>(Player:player, AimPosition:vector3, Targets:[]entity):?entity =
    var Nearest:?entity = false
    var NearestDistance:float = Inf
    if (Aim := Player.ProjectWorldToViewport[AimPosition]):
        for:
            Target : Targets
            Position := Target.GetGlobalTransform().Translation
            # カメラの後ろの目標は、ここで外れる
            OnScreen := Player.ProjectWorldToViewport[Position]
            ScreenDistance := Distance(Aim, OnScreen)
            ScreenDistance < NearestDistance
        do:
            set Nearest = option{Target}
            set NearestDistance = ScreenDistance
    Nearest
```

使うには`using { /Verse.org/Input }`が要ります。カメラの後ろにある点では失敗します。サンプルのように`for`の条件に書くと、後ろの目標は自然に外れます。

## 動きと注意点
返るのはピクセルではなく、センチメートルの`vector3`です。左上が原点で、`Left`は右へ行くほど大きく、`Up`は下へ行くほど小さい負の値になります。`Forward`はいつも0です。名前と向きが逆に見えるので、最初に1度`Print`して確かめると迷いません。

画面の外でも、カメラより前なら成功します。真下の遠い点では`Up`が-6410になりました（v44.00）。画面の中にあるかどうかは、返った値で判断します。測った環境では、画面の中心が`Left` 25.4、`Up` -14.29でした（v44.00）。右下の角は、この2倍です。

逆向きの変換は`DeprojectViewportToWorld`です。同じ単位の画面の点を渡すと、カメラのそばの始点`Origin`と、奥へ向かう`Direction`が返ります。奥行きは分からないので、当たった場所を知りたいなら[FindSweepHits](../entity/FindSweepHits.md)などで先を調べます。

どちらも、アップロードのバージョンがv41.00以降の島で使えます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
# Transforms a 3D world position to viewport space coordinates in centimeters. Returns a vector3 where `Left` is the horizontal viewport coordinate (positive is rightward from the screen's top-left corner) and `Up` is the vertical viewport coordinate (positive is upward, so a point below the top of the screen has a negative `Up`). `Forward` is always 0 because viewport coordinates are 2D. Fails if the world position is behind the camera.
(Player:player).ProjectWorldToViewport<native><public>(WorldPosition:(/Verse.org/SpatialMath:)vector3)<decides><reads>:(/Verse.org/SpatialMath:)vector3
```
