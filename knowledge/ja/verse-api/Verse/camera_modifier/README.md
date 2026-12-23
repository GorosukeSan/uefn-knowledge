# camera_modifier

> 要約: カメラの出力状態を変更できるオブジェクトの基底クラス（`modifier(camera_state)` を継承）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Base class for objects that can modify the output state of a camera.
camera_modifier<native><public> := class(modifier(camera_state)):
    Evaluate<override><native_callable>(InValue:camera_state)<reads>:camera_state = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Evaluate](Evaluate.md) |  |

## 挙動のまとめ
- `camera_modifier{}`（基底）の `Evaluate` は入力をそのまま返す（RenderLocation・回転・OrthographicProjectionWidth・PhysicalCameraWeight・Near・ProjectionMode すべて）（確認済み（v44.00 実機））。
- 派生の Evaluate で `camera_state{...}` を新しく作るとき、指定しなかったフィールドは既定値に戻る（OrthographicProjectionWidth 77 → 1000）。そのまま残したいフィールドは入力から写すか `CloneCameraState` を使う（片側だけ確認（v44.00 実機））。

## 注意点
- 公式ドキュメント（https://dev.epicgames.com/documentation/fortnite/build-reusable-steps-with-the-modifier-stack-api-in-fortnite 。実機ではない）: カメラで `camera_modifier` を派生して `Evaluate` を Verse で上書きすると、そのカメラはサーバーでだけ計算され、結果がプレイヤーへ複製される。Fortnite 標準の modifier だけで組んだカメラより反応が遅く感じることがある。
- 同じ公式ドキュメント: カメラの stack に、`camera_modifier` を継がず `modifier(camera_state)` を直接実装したクラスを積むと、積めるが効果が無い。`camera_modifier` を継ぐこと（上の `camera_modifier_stack` の実機結果と一致）。
