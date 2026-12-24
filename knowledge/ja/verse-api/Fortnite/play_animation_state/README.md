# play_animation_state

> 要約: アニメーションが今どの段階かを表します。[play_animation_instance](../play_animation_instance/README.md)の`GetState()`が返します。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`

## 使い方
再生しているかどうかだけなら、`IsPlaying[]`のほうが短く書けます。段階を分けて見たいときに使います。次の例は、始めた直後にエラーになっていないかを確かめます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }

# エラーで再生できていないときに成功する
IsBroken(Instance:play_animation_instance)<transacts><decides>:void =
    Instance.GetState() = play_animation_state.Error
```

## 動きと注意点
始めた直後は、問題なく再生していても`Interrupted`が返ることがあります。直後に見るのは`Error`かどうかだけにします。

## 宣言
```verse
# The potential states of a play animation instance.
play_animation_state<native><public> := enum:
    # The animation is blending in.
    BlendingIn
    # The animation has blended in, is playing, and has not begun blending out.
    Playing
    # The animation is playing and is blending out.
    BlendingOut
    # The animation completed successfully.
    Completed
    # The animation was stopped internally.
    Stopped
    # The animation was interrupted externally.
    Interrupted
    # An error occurred at creation or during playback.
    Error
```

## 値
| 値 | 意味 |
| --- | --- |
| `BlendingIn` | 今の姿勢からなじませている |
| `Playing` | 再生している |
| `BlendingOut` | 元の姿勢へ戻している |
| `Completed` | 最後まで再生した |
| `Stopped` | 止められた |
| `Interrupted` | 外から中断された |
| `Error` | 作るとき、または再生中にエラーが起きた |

## 関連
- [play_animation_instance](../play_animation_instance/README.md)
- [play_animation_result](../play_animation_result/README.md)
