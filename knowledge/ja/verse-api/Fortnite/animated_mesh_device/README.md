# animated_mesh_device

> 要約: スケルタルメッシュを置き、決めたアニメーションを再生するデバイスです。再生・一時停止・逆再生をVerseから操作できます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
開閉する門や動く機械のように、アニメーションを付けたメッシュを仕掛けに合わせて動かしたいときに使います。登場人物を置く場合の選び方は[character_device](../character_device/README.md)にまとめてあります。

## 使い方
次の例は、レバーを引くと門が開き、10秒たつと逆再生で閉まります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

animated_gate_device := class(creative_device):

    @editable
    Lever:button_device = button_device{}

    @editable
    Gate:animated_mesh_device = animated_mesh_device{}

    # 開くアニメーションの長さも含める
    @editable
    OpenSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        # レバーを引くまで動かさない
        Gate.Pause()
        loop:
            Lever.InteractedWithEvent.Await()
            Gate.Play()
            Sleep(OpenSeconds)
            Gate.PlayReverse()
```

開くアニメーションを一つ用意すれば、閉まる方は`PlayReverse`で済みます。「ループ」（*Loop*）はデフォルトでオンなので、オフにしておきます。オンのままだと、開く動きが繰り返されます。

再生が終わったことを知らせるイベントは無いので、アニメーションの長さを`OpenSeconds`に足して待ちます。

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
| 関数 | 説明 |
| --- | --- |
| `Play` | 再生を始める。一時停止していれば続きから。 |
| `Pause` | 一時停止する。 |
| `PlayReverse` | 逆向きに再生する。一時停止していれば続きから。 |
