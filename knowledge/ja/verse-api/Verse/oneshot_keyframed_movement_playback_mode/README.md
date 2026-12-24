# oneshot_keyframed_movement_playback_mode

> 要約: `keyframed_movement_component`に「1回だけ動いて止まる」と伝える値です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 使いどころ
開く扉や、上の階へ行くリフトのように、着いたら終わりの動きに使います。[SetKeyframes](../keyframed_movement_component/SetKeyframes.md)の二つ目の引数に、`{}`を付けて渡します。

## 使い方
```verse
Mover.SetKeyframes(array{Step}, oneshot_keyframed_movement_playback_mode{})
Mover.Play()
Mover.FinishedEvent.Await()
```

## 動きと注意点
- 三つの再生のしかたのうち、終わりがあるのはこれだけです。`FinishedEvent`を待ってから次の処理へ進む書き方は、この値と組み合わせます。
- 動き終わると、着いた場所に残ります。v44.00で上へ100cm動かすと、終わったあとも100cm上にあり、`IsPlaying[]`は失敗しました。

## 宣言
```verse
# Play once and stop.
oneshot_keyframed_movement_playback_mode<native><public> := class<final><concrete><computes>(keyframed_movement_playback_mode):
```

## 関連
- [loop_keyframed_movement_playback_mode](../loop_keyframed_movement_playback_mode/README.md)
- [扉や足場をなめらかに動かす](../../../uefn/06_Samples/TweenMove.md)
