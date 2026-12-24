# keyframed_movement_playback_mode

> 要約: [keyframed_movement_component](../keyframed_movement_component/README.md)の動きを、1回で終えるか、くり返すかを表す基底クラスです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 使いどころ
[SetKeyframes](../keyframed_movement_component/SetKeyframes.md)の2番目の引数に、次の三つのどれかを渡します。自分で継承して、新しい再生のしかたを作ることはできません。

| 再生のしかた | 渡す値 | 向いている物 |
| --- | --- | --- |
| 1回で止まる | [oneshot_keyframed_movement_playback_mode](../oneshot_keyframed_movement_playback_mode/README.md) | 開く扉、着いたら終わりのリフト |
| 最初の場所に戻ってくり返す | [loop_keyframed_movement_playback_mode](../loop_keyframed_movement_playback_mode/README.md) | 流れ続ける雲、ベルトコンベアの荷物 |
| 行きと帰りをくり返す | [pingpong_keyframed_movement_playback_mode](../pingpong_keyframed_movement_playback_mode/README.md) | 往復する足場 |

## 宣言
```verse
# Controls how the animation plays back.
keyframed_movement_playback_mode<native><public> := class<abstract><computes><epic_internal>:
```

## 関連
- [SetKeyframes](../keyframed_movement_component/SetKeyframes.md)
