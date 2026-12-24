# radio_device

> 要約: Fortniteに用意された曲を流すラジオです。ラジオの置き場所から鳴らすことも、登録した人から鳴らすこともできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
待合室のBGMや車内の音楽のように、曲を自分で用意せずに音楽を流したいときに使います。自分で取り込んだ曲や効果音を鳴らすなら、[audio_player_device](../audio_player_device/README.md)です。

## 使い方
ボタンを押すたびに、曲を流す・止めるを切り替えるジュークボックスです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

jukebox_device := class(creative_device):

    @editable
    PlayButton:button_device = button_device{}

    @editable
    Radio:radio_device = radio_device{}

    var IsPlaying:logic = false

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # 先に鳴り始めていても、止まった状態にそろえる
        Radio.Stop()
        set Subscriptions = array{PlayButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        if (IsPlaying?):
            Radio.Stop()
            set IsPlaying = false
        else:
            Radio.Play()
            set IsPlaying = true
```

いま鳴っているかを返す関数はありません（v44.10）。例のように、自分の変数で覚えます。始めに`Stop`を呼んでいるのは、実際の状態と変数をそろえるためです。

`Register(Agent)`は、その人を音の出どころに足します。「曲を流しながら歩くDJ」のような使い方です。終わったら`Unregister`か`UnregisterAll`で外します。

`Hide`で消えるのは、ラジオの見た目だけです。音も止めたいなら`Stop`を呼びます。

## 宣言
```verse
# Used to play curated music from the device or one or more registered `agent`s.
radio_device<public> := class<concrete><final>(creative_device_base):
    # Starts playing audio from this device.
    Play<public>():void = external {}

    # Stops playing audio from this device.
    Stop<public>():void = external {}

    # Adds the specified agent as a target for the Radio to play audio from
    Register<public>(Agent:agent):void = external {}

    # Removes the specified agent as a target for the Radio to play audio from if previously Registered
    Unregister<public>(Agent:agent):void = external {}

    # Removes all previously registered agents as targets for the Radio to play audio from
    UnregisterAll<public>():void = external {}

    # Shows this device in the world.
    Show<public>()<transacts>:void = external {}

    # Hides this device from the world.
    Hide<public>()<transacts>:void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Play` | 曲を流し始める。 |
| `Stop` | 曲を止める。 |
| `Register` | 渡した人を、曲の出どころに足す。 |
| `Unregister` | 渡した人を、曲の出どころから外す。 |
| `UnregisterAll` | 登録した全員を外す。 |
| `Show` | ラジオを見えるようにする。 |
| `Hide` | ラジオを見えなくする。 |
