# animation_controller.SetAnimation

> 要約: `Keyframes` の順に処理されるアニメーションを設定する。`Mode` で `animation_mode` を指定できる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Sets the animation for the `animation_controller`. Animations are processed in the order provided in `Keyframes`. See notes in `keyframe_delta` and `animation_mode` for more details on controlling the animations.
SetAnimation<public>(Keyframes:[]keyframe_delta, ?Mode:animation_mode):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
