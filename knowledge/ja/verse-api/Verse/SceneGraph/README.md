# SceneGraph（モジュール直下の関数・値）

> 要約: Verse のモジュール `SceneGraph`。直下の関数は 4 個（`MakeEntityHandle`・`CloneCameraBody`・`CloneCameraLens`・`CloneCameraState`）。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [MakeEntityHandle](MakeEntityHandle.md) | entity を指す entity_handle を作る。 |
| [CloneCameraBody](CloneCameraBody.md) | camera_body の複製を作る。 |
| [CloneCameraLens](CloneCameraLens.md) | camera_lens の複製を作る。 |
| [CloneCameraState](CloneCameraState.md) | camera_state の複製を作る。 |

## 仕様
- `CloneCameraLens` の委譲は UEFN v43.00 実機で、委譲の前に書いたフィールドだけが違う複製になる。
