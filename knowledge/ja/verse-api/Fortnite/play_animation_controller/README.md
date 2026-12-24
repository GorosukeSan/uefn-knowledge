# play_animation_controller

> 要約: プレイヤーやNPCのキャラクターに、好きなアニメーションを再生させます。ポーズ、あいさつ、儀式の動きなどに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`

## 使い方
キャラクターの`GetPlayAnimationController[]`で取り出します。次の例は、NPCがあいさつの動きを最後までしてから、次へ進みます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Fortnite.com/Characters }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

# 最後まで再生できたときだけ true
PlayGreeting(Npc:agent, Greeting:animation_sequence)<suspends>:logic =
    if (Controller := Npc.GetFortCharacter[].GetPlayAnimationController[]):
        Result := Controller.PlayAndAwait(Greeting)
        if (Result = play_animation_result.Completed):
            true
        else:
            false
    else:
        false
```

終わるまで待つなら`PlayAndAwait`、再生しながら別のことをするなら`Play`を使います。`Play`が返す[play_animation_instance](../play_animation_instance/README.md)で、あとから止めたり、終わりを待ったりできます。

## 動きと注意点
### 指定できること
`Play`と`PlayAndAwait`は、同じ指定を受け取ります。どれも省略できます。

| 名前 | 内容 |
| --- | --- |
| `?Layer` | 全身か、上半身だけか（[play_animation_layer](../play_animation_layer/README.md)） |
| `?PlayRate` | 再生の速さの倍率 |
| `?PlayCount` | 繰り返す回数 |
| `?StartPositionSeconds` | 何秒目から始めるか |
| `?BlendInTime` | 今の姿勢からなじませる秒数 |
| `?BlendOutTime` | 元の姿勢へ戻す秒数 |

### 繰り返すとき
`?PlayCount`に`-1.0`を入れると、すぐに`Error`で終わります。ずっと続けたいなら、`1000.0`のような大きい数を入れて、要らなくなったら`Stop()`で止めます。

姿勢が残る、すぐ中断される、といった困りごとは[キャラクターのアニメーション再生](../../../uefn/03_UI_Presentation/CharacterAnimationPlayback.md)にまとめています。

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
| 関数 | 説明 |
| --- | --- |
| `PlayAndAwait` | 再生して、終わるまで待つ。終わり方を返す |
| `Play` | 再生を始めて、すぐに返る。操作用の値を返す |
| `GetPlayAnimationController`（拡張） | キャラクターから取り出す |

## 関連
- [play_animation_instance](../play_animation_instance/README.md)
- [play_animation_layer](../play_animation_layer/README.md)
- [play_animation_result](../play_animation_result/README.md)
