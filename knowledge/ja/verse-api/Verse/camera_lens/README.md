# camera_lens

> 要約: 実物のカメラのレンズにあたる設定です。写る広さとぼけ方を決めます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
[physical_camera_component](../physical_camera_component/README.md)の`Lens`に入れるか、自作のモディファイアで[camera_state](../camera_state/README.md)の`Lens`として返します。`perspective_camera_component`の画角は`FieldOfView`で決めるので、こちらは使いません。

## 使い方
使う物だけを書けば、残りはデフォルトになります。ピントを合わせたい距離を`FocusDistance`に入れると、その前後がぼけます。

```verse
# 人物を大きく写し、3 m先にピントを合わせる
set Camera.Lens = camera_lens:
    FocalLengthMillimeters := 85.0
    FStop := 1.8
    FocusDistance := option{300.0}
```

今のレンズの一部だけを変える例は、[physical_camera_component](../physical_camera_component/README.md)にあります。

## 動きと注意点
- ぼかすには`FocusDistance`が要ります。未設定なら、F値を小さくしてもぼけません。
- デフォルトは、焦点距離12 mm、F値2.8、スクイーズ1.0、絞り羽根0枚、ピントは未設定です（v44.00）。
- 負の焦点距離やF値0もエラーにならず、そのまま入ります（v44.00）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Camera lens settings
camera_lens<native><public> := class<computes>:
    # Focal length of the lens in millimeters.
    FocalLengthMillimeters<native><public>:float = external {}

    # Aperture of the lens in FStop.
    FStop<native><public>:float = external {}

    # Squeeze factor for anamorphic lenses.
    SqueezeFactor<native><public>:float = external {}

    # Number of blades of diaphragm.
    BladeCount<native><public>:int = external {}

    # Focus distance in centimeters. If not set, then depth of field will be disabled
    FocusDistance<native><public>:?float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `FocalLengthMillimeters` | `float` | 焦点距離（mm）。長いほど狭く、大きく写る。 |
| `FStop` | `float` | 絞り（F値）。 |
| `SqueezeFactor` | `float` | アナモルフィックレンズの、横の圧縮率。 |
| `BladeCount` | `int` | 絞り羽根の枚数。 |
| `FocusDistance` | `?float` | ピントを合わせる距離（cm）。`false`ならぼかさない。 |

## 関連
- [camera_body](../camera_body/README.md)
