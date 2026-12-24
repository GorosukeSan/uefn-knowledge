# orthographic_camera_component

> 要約: 遠近を付けずに写すカメラです。近くの物も遠くの物も、同じ大きさに見えます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
真上から見下ろすパズルや、横スクロールのように、距離で大きさが変わると見づらい画面に向きます。普通の見え方でよければ[perspective_camera_component](../perspective_camera_component/README.md)を使います。

## 使い方
写る広さは、カメラを近づけても変わりません。`OrthographicProjectionWidth`に、画面の横幅に入れたい長さをcmで入れます。例えば1マス200 cmの盤を横に12マス見せたいなら、`2400.0`に余白を足した値です。

```verse
# 盤の広さに合わせる。Cameraはentityに付いているorthographic_camera_component
set Camera.OrthographicProjectionWidth = SquareSize * ColumnCount * 1.1
```

画面に出すには、ほかのカメラと同じく[camera_director_component](../camera_director_component/README.md)へ渡します。

## 動きと注意点
- 最初の値は`1000.0`（10 m）です（v44.00）。キャラクターを広い場所で見せるには狭いので、置いたら合わせておきましょう。
- `0.0`や負の値もそのまま入ります（v44.00）。計算で出すときは、0より大きいことを確かめます。
- カメラを替えても、キャラクターの向く方向はFortniteの標準のカメラが基準です。見下ろしや横スクロールで操作がずれる場合の直し方は、[Scene Graphのカメラ](../../../uefn/03_UI_Presentation/SceneGraphCamera.md)の8にあります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Simple orthographic camera.
orthographic_camera_component<native><public> := class<final_super>(camera_component):
    @editable
    # Determines how wide the camera projects in orthographic mode, in centimeters
    var OrthographicProjectionWidth<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `OrthographicProjectionWidth` `@editable` | `float` | 画面の横幅に写る長さ（cm）。 |

## 関連
- [camera_component](../camera_component/README.md)
- [平行投影のカメラ（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/camera/orthographic-camera-component/)
