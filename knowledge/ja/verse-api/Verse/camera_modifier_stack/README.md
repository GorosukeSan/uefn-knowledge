# camera_modifier_stack

> 要約: カメラ状態用のモディファイアスタック（`modifier_stack(camera_state)` を継承）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Modifier stack for camera state.
camera_modifier_stack<native><public> := class(modifier_stack(camera_state)):
    # Returns a camera_state which is the input evaluated against each modifier in the stack, executed in stack order.
    Evaluate<native><override>(InValue:camera_state)<reads>:camera_state
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Evaluate](Evaluate.md) | Returns a camera_state which is the input evaluated against each modifier in the stack, executed in stack order. |

## 挙動のまとめ
- Verse で `camera_modifier_stack{}` を作って `AddModifier` で積んでも、`Evaluate` は入力をそのまま返した（積んだ modifier が呼ばれない）（確認済み（v44.00 実機）: 2 つ積んだときと Up+100）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `camera_modifier を継がず modifier(camera_state) を実装した Left+5 を、camera_modifier_stack / 汎用 stack で` → `rawInCameraStack=0.000000 rawInGeneric=5.000000 stackIsModifier=f`

## 注意点
- 公式ドキュメント（modifier stack のガイド）でも、`modifier(camera_state)` を直接実装したクラスはカメラの stack に積めるが効果が無く、`camera_modifier` を継ぐ必要があるとされている（上の実機結果と一致）。
