# play_animation_controller

> 要約: オブジェクト上でアニメーションを再生するためのインターフェース。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`

## 宣言
```verse
# An interface for playing an animation on an object.
play_animation_controller<native><public> := interface<epic_internal>:
    # Play an animation sequence.
    PlayAndAwait<public>(AnimationSequence:animation_sequence, ?Layer:play_animation_layer = external {}, ?PlayRate:float = external {}, ?PlayCount:float = external {}, ?StartPositionSeconds:float = external {}, ?BlendInTime:float = external {}, ?BlendOutTime:float = external {})<suspends>:play_animation_result

    # Start an animation sequence and obtain an instance to query and manipulate.
    Play<public>(AnimationSequence:animation_sequence, ?Layer:play_animation_layer = external {}, ?PlayRate:float = external {}, ?PlayCount:float = external {}, ?StartPositionSeconds:float = external {}, ?BlendInTime:float = external {}, ?BlendOutTime:float = external {}):play_animation_instance
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `PlayAndAwait` | アニメーションシーケンスを再生し、終了または中断まで待機して`play_animation_result`を返す（`<suspends>`）。`Play`と同じオプション引数を取る。 |
| `Play` | アニメーションシーケンスを開始し、状態の取得や操作ができる`play_animation_instance`を返す。`?Layer`・`?PlayRate`・`?PlayCount`・`?StartPositionSeconds`・`?BlendInTime`・`?BlendOutTime`で再生方法を指定できる。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
