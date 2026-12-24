# camera_state

> 要約: ある瞬間のカメラの写り方を、位置、向き、レンズまでまとめた値です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
自分で[camera_modifier](../camera_modifier/README.md)を作るときに使います。`Evaluate`に今の状態として届き、変えた物を返します。カメラを動かしたいだけなら、これを作る必要はなく、`entity`を動かすか用意されたモディファイアを積みます。

## 使い方
項目はあとから書き換えられないので、`CloneCameraState`で写しながら新しい物を作ります。先に書いた項目が、写した値より優先されます。

```verse
# 手前の10 cmより近い物を写さない状態を作る
MakeNearState<constructor>(Source:camera_state)<computes> := camera_state:
    NearClippingPlaneDistance := option{10.0}
    CloneCameraState<constructor>(Source)

# Evaluateの中で返す
MakeNearState(InValue)
```

モディファイアとして動く完全な例は、[camera_modifier](../camera_modifier/README.md)にあります。

## 動きと注意点
- `RenderLocation`と`RenderRotation`は写すときの位置と向きです。変えても、カメラの`entity`は動きません。画面の揺れを足しても、`entity`の位置を使う処理には影響しないということです。
- `PhysicalCameraWeight`は、`Body`と`Lens`をどれくらい使うかの割合です。`0.0`のままではレンズを変えても効きません。範囲の外の値は0〜1に収めて使われますが、読むと入れた値のまま返ります（v44.00で`2.0`は`2.0`でした）。
- 位置と向きだけを書いて作ると、遠近ありの投影、投影の幅1000 cm、`PhysicalCameraWeight`は`0.0`になります（v44.00）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Represents the entire state of a camera. It is used by the camera modifier API to allow modification of the output state of a camera.
camera_state<native><public> := class<final><computes>:
    # Render location of the camera. This render location can be modified by camera directions (like camera shakes), without modifying the physical location of any camera entity.
    RenderLocation<native><public>:(/Verse.org/SpatialMath:)vector3

    # Render rotation of the camera. This render rotation can be modified by camera directions (like camera shakes), without modifying the physical location of any camera entity.
    RenderRotation<native><public>:(/Verse.org/SpatialMath:)rotation

    # Determines how wide the camera projects in orthographic mode, in centimeters - Used only if projection mode is orthographic.
    OrthographicProjectionWidth<native><public>:float = external {}

    # Physical camera body settings.
    Body<native><public>:camera_body = external {}

    # Physical camera lens settings.
    Lens<native><public>:camera_lens = external {}

    # Projection mode - perspective or orthographic.
    ProjectionMode<native><public>:camera_projection_mode = external {}

    # How much to apply physical camera settings, from `0.0` (not applied) to `1.0` (fully applied). Values outside this range are clamped.
    PhysicalCameraWeight<native><public>:float = external {}

    # Near clipping plane distance override, in centimeters. If not set then use the default settings.
    NearClippingPlaneDistance<native><public>:?float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `RenderLocation` | `vector3` | 写す位置。作るときに必ず書く。 |
| `RenderRotation` | `rotation` | 写す向き。作るときに必ず書く。 |
| `ProjectionMode` | `camera_projection_mode` | 遠近あり（`Perspective`）か、なし（`Orthographic`）か。 |
| `OrthographicProjectionWidth` | `float` | 遠近なしのときに画面の横幅に写る長さ（cm）。 |
| `Body` | `camera_body` | センサーとシャッターの設定。 |
| `Lens` | `camera_lens` | レンズの設定。 |
| `PhysicalCameraWeight` | `float` | `Body`と`Lens`を使う割合（0〜1）。 |
| `NearClippingPlaneDistance` | `?float` | これより手前を写さない距離（cm）。`false`ならデフォルトの設定。 |

## 関連
- [camera_modifier](../camera_modifier/README.md)
- [camera_lens](../camera_lens/README.md)
- [camera_body](../camera_body/README.md)
