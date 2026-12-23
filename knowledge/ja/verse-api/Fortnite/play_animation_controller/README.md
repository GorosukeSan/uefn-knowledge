# play_animation_controller

> 要約: オブジェクト上でアニメーションを再生するためのインターフェース。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`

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
| [PlayAndAwait](PlayAndAwait.md) | Play an animation sequence. |
| [Play](Play.md) | Start an animation sequence and obtain an instance to query and manipulate. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
