# camera_modifier

> 要約: カメラの出力状態を変更できるオブジェクトの基底クラス（`modifier(camera_state)` を継承）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Base class for objects that can modify the output state of a camera.
camera_modifier<native><public> := class(modifier(camera_state)):
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Evaluate](Evaluate.md) |  |

## 注意点
- 実験的（`@experimental`）な機能。
