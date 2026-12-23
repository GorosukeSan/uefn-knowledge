# SceneGraph（モジュール直下の関数・値）

> 要約: Verse のモジュール `SceneGraph`。直下の関数は 4 個（`MakeEntityHandle`・`CloneCameraBody`・`CloneCameraLens`・`CloneCameraState`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [MakeEntityHandle](MakeEntityHandle.md) | Returns a handle that refers to the `Target` entity. |
| [CloneCameraBody](CloneCameraBody.md) | Constructor that clones an existing camera_body. Useful for writing camera modifiers as it makes it easier to create a c |
| [CloneCameraLens](CloneCameraLens.md) | Constructor that clones an existing camera_lens. Useful for writing camera modifiers as it makes it easier to create a c |
| [CloneCameraState](CloneCameraState.md) | Constructor that clones an existing camera_state. Useful for writing camera modifiers as it makes it easier to create a |

## 仕様
- `CloneCameraLens` の委譲は UEFN v43.00 実機で、委譲の前に書いたフィールドだけが違う複製になる。
