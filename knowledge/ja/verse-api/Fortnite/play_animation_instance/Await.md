# play_animation_instance.Await

> 要約: アニメーションが完了または中断されるまで待機し、`play_animation_result`を返す（`<suspends>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Helper function that waits for the animation to complete or be interrupted.
Await<public>()<suspends>:play_animation_result = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
