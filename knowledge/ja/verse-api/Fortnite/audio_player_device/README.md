# audio_player_device

> 要約: 効果音やBGMを鳴らすデバイスです。鳴らす音、大きさ、聞こえる範囲はデバイスの設定で決め、Verseからは「いつ、誰に」を決めます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
正解の音、エリアごとのBGM、カウントダウンの音など、コードの出来事に合わせて鳴らしたいときに使います。演出の動きと音をぴったり合わせたいときは、[cinematic_sequence_device](../cinematic_sequence_device/README.md)のシーケンスに音も入れます。

## 使い方
次の例は、エリアに入った人にだけBGMを聞かせ、出たら止めます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# エリアにいる人にだけ BGM を聞かせる
area_music_device := class(creative_device):
    @editable
    Area:volume_device = volume_device{}

    # Heard by Instigator に設定する
    @editable
    Music:audio_player_device = audio_player_device{}

    OnBegin<override>()<suspends>:void =
        Area.AgentEntersEvent.Subscribe(OnEnter)
        Area.AgentExitsEvent.Subscribe(OnExit)

    OnEnter(Agent:agent):void =
        Music.Play(Agent)

    OnExit(Agent:agent):void =
        Music.Stop(Agent)
```

`Play(Agent)`と`Stop(Agent)`が使えるのは、デバイスの設定が`Heard by Instigator`のときだけです。全員に聞かせる音なら、引数なしの`Play()`で鳴らします。

1人ずつ鳴らすと、曲の位置は人によってずれます。

## 動きと注意点
### キャラクターから音を出す
`Register(Agent)`した相手は、次に鳴らすときの音の出どころになります。「鬼の足元から音がする」ような使い方です。

登録は次の再生から効くもので、すでに鳴っている音には加わりません。途中参加の人へ流れている曲を届けたいときは、`Register`ではなく`Play(Agent)`を使います。

### 鳴らないとき
`Disable`したデバイスは`Play`しても鳴りません。`Disable`は鳴っている音も止めるので、「もう鳴らさない」と「今の音を止める」を分けたいなら`Stop`を使います。それでも鳴らないときは、聞こえる相手の設定と、呼んでいる`Play`の形が合っているかを見ましょう。

## 宣言
```verse
# Used to configure and play audio from the device location or from registered `agent`s.
audio_player_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device. Allows this device to be triggered from other linked devices (i.e. triggers) and allow calls to `Play` to succeed.
    Enable<public>():void = external {}

    # Disables this device. No longer allows this device to be triggered from other linked devices (i.e. triggers) and will stop any currently playing audio.
    Disable<public>():void = external {}

    # Starts playing audio from this device for `Agent`. This can only be used when the device is set to be *Heard by Instigator*.
    Play<public>(Agent:agent):void = external {}

    # Starts playing audio from this device.
    Play<public>():void = external {}

    # Stops any audio playing from this device for `Agent`. This can only be used when the device is set to be *Heard by Instigator*.
    Stop<public>(Agent:agent):void = external {}

    # Stops any audio playing from this device.
    Stop<public>():void = external {}

    # Adds `Agent` as a target to play audio from when activated.
    Register<public>(Agent:agent):void = external {}

    # Removes `Agent` as a target to play audio from when activated.
    Unregister<public>(Agent:agent):void = external {}

    # Removes all previously registered `agent`s as valid targets to play audio from when activated.
    UnregisterAll<public>():void = external {}

    # Shows this device in the world.
    Show<public>()<transacts>:void = external {}

    # Hides this device from the world.
    Hide<public>()<transacts>:void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | デバイスを有効にする。 |
| `Disable` | 無効にする。鳴っている音も止まる。 |
| `Play` | 鳴らす。1人にだけ聞かせるときは相手を渡す。 |
| `Stop` | 止める。1人にだけ聞かせている音は、その相手を渡す。 |
| `Register` | 音の出どころにする相手を足す。次の再生から効く。 |
| `Unregister` | 登録した相手を外す。 |
| `UnregisterAll` | 登録した相手を全員外す。 |
| `Show` | デバイスの見た目を出す。 |
| `Hide` | デバイスの見た目を隠す。 |

## 関連
- [シーケンスと音の再生対象](../../../uefn/04_Gameplay_Platform/SequenceAndAudioDevices.md)
- [cinematic_sequence_device](../cinematic_sequence_device/README.md)
