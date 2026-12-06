# animation_controller.Stop

> 要約: 再生を止めて最初のキーフレームに戻し、プロップのトランスフォームもリセットする。`Playing` か `Paused` の状態で呼べる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Stops playback and resets the animation to the first keyframe. Also resets the prop transform. Calling this method is valid while the animation is in the `Playing` or `Paused` states.
Stop<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
