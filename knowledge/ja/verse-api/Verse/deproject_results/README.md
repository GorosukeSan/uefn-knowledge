# deproject_results

> 要約: 画面の1点を、ワールドの中を奥へ伸びる線に直した結果です。線の始点`Origin`と向き`Direction`が入っています。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Input`

## 使いどころ
指やカーソルで押した場所に物を置く、画面の印の先にある物を選ぶ、といった処理に使います。`Player.DeprojectViewportToWorld(画面の位置)`の戻り値として受け取ります。

画面の点だけでは奥行きが決まらないので、返ってくるのは位置ではなく線です。「線がどこで止まるか」は自分で計算します。逆に、ワールドの物が画面のどこに見えるかは[ProjectWorldToViewport](../player/ProjectWorldToViewport.md)で調べます。

## 使い方
見下ろし型のゲームで、押した場所の地面の位置を求める関数です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Input }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# 画面の点が指している、高さ GroundHeight（cm）の平らな地面の位置
FindGroundPoint<public>(Player:player, ViewportPosition:vector3, GroundHeight:float)<transacts><decides>:vector3 =
    Ray := Player.DeprojectViewportToWorld(ViewportPosition)
    # 空や真横を向いた線は、地面に届かない
    Ray.Direction.Up < 0.0
    DistanceToGround := (GroundHeight - Ray.Origin.Up) / Ray.Direction.Up
    # カメラが地面より下にあるときは失敗する
    DistanceToGround > 0.0
    Ray.Origin + Ray.Direction * DistanceToGround
```

`ViewportPosition`は、`TouchMapping`を有効にして`PointerSelect`から受け取った値をそのまま渡せます（[UIモジュール](../UI/README.md)）。単位はピクセルではなくcmです。

平らな地面なら、この計算だけで済みます。でこぼこの地形や物に当てたいときは、`Origin`から`Direction`の向きへ[レイキャスト](../../../uefn/02_SceneGraphDesign/Raycast.md)を飛ばします。

## 動きと注意点
`Origin`はカメラの位置です。そこから線を飛ばすと、カメラの前にいる自分のキャラクターや、画面に映らないほど近い物にも当たります。キャラクターは結果から除き、近すぎる当たりも飛ばしてください。

`Direction`は長さ1の向きです。何cm先かを掛けて使います。たとえば10 m先の点は`Ray.Origin + Ray.Direction * 1000.0`です。

地平線の近くを押すと、線が地面に届くのはとても遠くになります。置ける範囲を決めておき、遠すぎる位置は断ります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
# Holds the world-space ray produced by deprojecting a viewport coordinate.
deproject_results<native><public> := struct:
    # World space position of the camera (the ray's origin). This is the camera eye point, not the near plane — a trace starting here may intersect geometry between the camera and the near plane that is not visible on screen. Use collision filtering to ignore the player pawn, or advance the start point along Direction past the near clip distance.
    Origin<native>:(/Verse.org/SpatialMath:)vector3

    # Normalized world space direction vector of the ray, pointing from the camera through the given viewport coordinate into the scene.
    Direction<native>:(/Verse.org/SpatialMath:)vector3
```

- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Origin` | `vector3` | 線の始点。カメラの位置。 |
| `Direction` | `vector3` | 奥へ向かう、長さ1の向き。 |

## 関連
- [player](../player/README.md)
