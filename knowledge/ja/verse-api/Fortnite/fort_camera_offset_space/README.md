# fort_camera_offset_space

> 要約: カメラをずらすときに、どの向きを基準にするかを表す列挙型です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
[fort_offset_camera_modifier](../fort_offset_camera_modifier/README.md)の`OffsetSpace`に入れます。

| 値 | 基準 | 使う場面 |
| --- | --- | --- |
| `CameraSpace` | カメラの向き（デフォルト） | 肩越しの視点のように、画面で見て横へずらす |
| `PivotSpace` | カメラの中心となる点の向き | カメラが回る中心から見てずらす |
| `GlobalSpace` | ワールドの向き | カメラがどこを向いていても、真上へ上げる |

## 使い方
```verse
# カメラの向きに関係なく、1 m上げる
fort_offset_camera_modifier:
    TranslationOffset := vector3{Up := 100.0}
    OffsetSpace := fort_camera_offset_space.GlobalSpace
```

## 動きと注意点
- 左を向いたカメラを前へ100 cmずらすと、`CameraSpace`では左へ、`GlobalSpace`ではワールドの前へ動きました（v44.00）。
- ほかのモディファイアを追加していないカメラでは、`PivotSpace`は`CameraSpace`と同じ結果でした（v44.00）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
fort_camera_offset_space<native><public> := enum<open>:
    CameraSpace
    PivotSpace
    GlobalSpace
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 関連
- [fort_offset_camera_modifier](../fort_offset_camera_modifier/README.md)
