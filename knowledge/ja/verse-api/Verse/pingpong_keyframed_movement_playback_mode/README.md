# pingpong_keyframed_movement_playback_mode

> 要約: 最後まで行ったら逆向きに戻るのを繰り返す再生モード。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# Play continuously reversing direction at each end.
pingpong_keyframed_movement_playback_mode<native><public> := class<final><concrete><computes>(keyframed_movement_playback_mode):
```

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Up+100 / 0.4 秒を pingpong で再生して 0.9 秒後（2 往復目の行き）` → `after0.9s up=25.399723`
