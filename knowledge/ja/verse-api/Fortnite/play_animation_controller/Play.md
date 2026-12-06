# play_animation_controller.Play

> 要約: アニメーションシーケンスを開始し、状態の取得や操作ができる`play_animation_instance`を返す。`?Layer`・`?PlayRate`・`?PlayCount`・`?StartPositionSeconds`・`?BlendInTime`・`?BlendOutTime`で再生方法を指定できる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Start an animation sequence and obtain an instance to query and manipulate.
Play<public>(AnimationSequence:animation_sequence, ?Layer:play_animation_layer = external {}, ?PlayRate:float = external {}, ?PlayCount:float = external {}, ?StartPositionSeconds:float = external {}, ?BlendInTime:float = external {}, ?BlendOutTime:float = external {}):play_animation_instance
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
