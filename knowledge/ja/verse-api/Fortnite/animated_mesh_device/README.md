# animated_mesh_device

> 要約: スケルタルメッシュを選んでスポーンし、特定のアニメーションを再生するよう設定するデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to select, spawn, and configure a skeletal mesh to play a specific animation.
animated_mesh_device<public> := class<concrete><final>(creative_device_base):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Play](Play.md) | Starts or resumes playback of the animation. |
| [Pause](Pause.md) | Pauses playback of the animation. |
| [PlayReverse](PlayReverse.md) | Starts or resumes reverse playback of the animation. |
