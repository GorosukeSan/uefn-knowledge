# audio_mixer_device

> 要約: 音の種類ごとの音量を、まとめて切り替えるデバイスです。どの音をどれだけ下げるかは、コントロールバスミックスというアセットに入れておきます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
会話の間はBGMだけを下げる、水中では全体を小さくする、しゃがんでいる間は足音以外を小さくする、といった切り替えに使います。下げられるのは「足音」「武器」のような系統の単位で、特定の1音だけは選べません。

曲を1つ止めるだけなら、鳴らしている[audio_player_device](../audio_player_device/README.md)の`Stop`で足ります。

## 使い方
`ActivateMix`でかけて、`DeactivateMix`で戻します。アナウンスの5秒間だけ、ほかの音を下げてみます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

announcement_device := class(creative_device):

    @editable
    AnnounceTrigger:trigger_device = trigger_device{}

    @editable
    Voice:audio_player_device = audio_player_device{}

    # 声以外の系統を下げたミックスを入れておく
    @editable
    DuckingMixer:audio_mixer_device = audio_mixer_device{}

    @editable
    VoiceSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        loop:
            AnnounceTrigger.TriggeredEvent.Await()
            DuckingMixer.ActivateMix()
            Voice.Play()
            Sleep(VoiceSeconds)
            DuckingMixer.DeactivateMix()
```

ミックスのアセットの作り方と、系統の名前は、[Audioデバイス](../../../uefn/03_UI_Presentation/AudioDevices.md)の11にあります。

### 一部の人にだけかける
詳細パネルの「聞こえる対象」（*Can Be Heard By*）を「登録されたプレイヤー」か「登録されていないプレイヤー」にしてから、`Register(Agent)`で人を足します。ほかの設定では、登録しても変わりません。

ミックスをかけた後に登録を変えても、反映されないことがあります。人を変えたら、`DeactivateMix`して0.2秒ほど待ち、`ActivateMix`でかけ直します（同じページの4）。

## 宣言
```verse
# Used to manage sound buses via control bus mixes set on the Audio Mixer Device.
audio_mixer_device<public> := class<concrete><final>(creative_device_base):
    # Activates the mix set on the audio mixer.
    ActivateMix<public>():void = external {}

    # Deactivates the mix set on the audio mixer.
    DeactivateMix<public>():void = external {}

    # Adds `Agent` as a target when using the *CanBeHeardBy* Registered Players or NonRegisteredPlayers options.
    Register<public>(Agent:agent):void = external {}

    # Removes `Agent` as a target when using the *CanBeHeardBy* Registered Players or NonRegisteredPlayers options.
    Unregister<public>(Agent:agent):void = external {}

    # Removes all previously registered `agent`s when using the *CanBeHeardBy* Registered Players or NonRegisteredPlayers options.
    UnregisterAll<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `ActivateMix` | 設定したミックスをかける。 |
| `DeactivateMix` | 設定したミックスを外す。 |
| `Register` | 対象の人を足す。*CanBeHeardBy*が登録の有無で分ける設定のときだけ使う。 |
| `Unregister` | 対象から外す。 |
| `UnregisterAll` | 登録した全員を外す。 |

## 関連
- [Audioデバイス](../../../uefn/03_UI_Presentation/AudioDevices.md)
