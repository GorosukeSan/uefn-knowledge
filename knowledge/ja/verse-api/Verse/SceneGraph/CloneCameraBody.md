# SceneGraph.CloneCameraBody

> 要約: camera_body の複製を作る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Constructor that clones an existing camera_body. Useful for writing camera modifiers as it makes it easier to create a camera_body that is a copy of another with some values modified.
CloneCameraBody<constructor><public>(CameraBody:camera_body)<computes>:camera_body = external {}
```

## 性質（宣言から）
- `<computes>`: 純粋な計算
- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `camera_body{} を Clone して SensorWidthMillimeters を比べる` → `sensorWidth=24.000000/24.000000`

## 仕様
- `<constructor>` の関数から `CloneCameraBody<constructor>(Src)` と委譲でき、委譲の前に書いたフィールドは複製に残り、書かなかったフィールドは元の値になる（`CloneCameraLens` で UEFN v43.00 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph }
MakeWide<constructor>(Src:camera_body) := camera_body:
    SensorWidthMillimeters := 36.0
    CloneCameraBody<constructor>(Src)
```
