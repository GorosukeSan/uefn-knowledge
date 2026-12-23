# animated_mesh_device

> 要約: スケルタルメッシュを選んでスポーンし、特定のアニメーションを再生するよう設定するデバイス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to select, spawn, and configure a skeletal mesh to play a specific animation.
animated_mesh_device<public> := class<concrete><final>(creative_device_base):
    # Starts or resumes playback of the animation.
    Play<public>():void = external {}

    # Pauses playback of the animation.
    Pause<public>():void = external {}

    # Starts or resumes reverse playback of the animation.
    PlayReverse<public>():void = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Play](Play.md) | Starts or resumes playback of the animation. |
| [Pause](Pause.md) | Pauses playback of the animation. |
| [PlayReverse](PlayReverse.md) | Starts or resumes reverse playback of the animation. |

## 実機での挙動
<!-- CHK:BEGIN -->
