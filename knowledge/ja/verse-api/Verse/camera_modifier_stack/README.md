# camera_modifier_stack

> 要約: カメラ状態用のモディファイアスタック（`modifier_stack(camera_state)` を継承）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Modifier stack for camera state.
camera_modifier_stack<native><public> := class(modifier_stack(camera_state)):
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Evaluate](Evaluate.md) | Returns a camera_state which is the input evaluated against each modifier in the stack, executed in stack order. |

## 注意点
- 実験的（`@experimental`）な機能。
