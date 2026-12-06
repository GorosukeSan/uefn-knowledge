# fort_attach_to_entity_camera_modifier

> 要約: カメラを対象のエンティティにアタッチするカメラモディファイア。`camera_modifier` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/SceneGraphCameras`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that attaches the camera to a target entity.
fort_attach_to_entity_camera_modifier<native><public> := class<concrete>(camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `TargetEntity` `@editable` | `var TargetEntity<native><public>:entity = external {}` | Entity to attach to. |
| `ShouldFollowTranslation` `@editable` | `var ShouldFollowTranslation<native><public>:logic = external {}` | Modify the render location to attach to the target's location? |
| `ShouldFollowOrientation` `@editable` | `var ShouldFollowOrientation<native><public>:logic = external {}` | Modify the render rotation to attach to the target's rotation? |
