# cinematic_sequence_device

> 要約: シーケンサーで作った演出を、Verseから再生したり止めたりするデバイスです。カットシーン、扉が開く動き、ボスの登場などに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
カメラ、物の動き、音をまとめて時間どおりに動かしたいときに向いています。propを1つ往復させるだけなら、[creative_prop](../creative_prop/README.md)を動かす方が手軽です。

## 使い方
次の例は、門が開く演出を流し、終わるかスキップされたらバリアを消します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 門が開く演出を流す。ボタンでスキップでき、終わったらバリアを消す
gate_opening_device := class(creative_device):
    @editable
    GateTrigger:trigger_device = trigger_device{}

    @editable
    SkipButton:button_device = button_device{}

    # Everyone 設定で、ループしないシーケンス
    @editable
    GateSequence:cinematic_sequence_device = cinematic_sequence_device{}

    @editable
    GateBarrier:barrier_device = barrier_device{}

    OnBegin<override>()<suspends>:void =
        GateTrigger.TriggeredEvent.Await()
        GateSequence.Play()
        race:
            GateSequence.StoppedEvent.Await()
            block:
                SkipButton.InteractedWithEvent.Await()
                GateSequence.GoToEndAndStop()
        GateBarrier.Disable()
```

演出の長さを`Sleep`で待つ書き方だと、後から演出を伸ばしたときに秒数も直すことになります。`StoppedEvent`を待てば、そのまま合います。

スキップには`Stop`ではなく`GoToEndAndStop`を使います。`Stop`は止めるだけで最後まで進めないので、門が開き切った状態になりません。

## 動きと注意点
### 誰に見せるか
引数なしの`Play()`が効くのは、デバイスの設定が`Everyone`のときだけです。それ以外の設定では`Play(Agent)`のように相手を渡します。止めるときも同じ相手を渡します。

1台で何人分も別々に流すのには向きません。1人用の設定で続けて`Play(Agent)`すると、一部の人にしか流れないことがあります。同時に見る人数分のデバイスを並べて、1人に1台ずつ割り当てます（[割り当て方](../../../uefn/04_Gameplay_Platform/SequenceAndAudioDevices.md)）。

### StoppedEventが来ないとき、来すぎるとき
ループ再生の設定だと止まらないので、イベントは来ません。シーケンスを割り当てていないなど、長さが0のデバイスでも来ませんでした（v44.00）。`Await`の前に`GetSequenceLength()`が0より大きいかを見ておくと、待ち続けるのを防げます。

逆に、自分で`Stop`を呼んだときにも届きます。誰の再生が止まったのかは分からないので、1人1台にしておくと迷いません。

### 位置と速さ
位置は秒でもフレームでも読み書きできます。シーケンスを割り当てていない（長さ0の）デバイスを再生すると、`GetPlaybackTime()`は`NaN`を返しました（v44.10）。`NaN`は数との大小の比較が成り立たないので、計算に使う前に長さを確かめます。`SetPlayRate(2.0)`で2倍の速さになります。

## 宣言
```verse
# Used to trigger level sequences that allow coordination of cinematic animation, transformation, and audio tracks.
cinematic_sequence_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the sequence is stopped.
    StoppedEvent<public>:listenable(tuple()) = external {}

    # Plays the sequence. This will only work when the device is set to *Everyone*
    Play<public>():void = external {}

    # Plays the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    Play<public>(Agent:agent):void = external {}

    # Plays the sequence in reverse. This will only work when the device is set to *Everyone*
    PlayReverse<public>():void = external {}

    # Plays the sequence in reverse. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    PlayReverse<public>(Agent:agent):void = external {}

    # Stops the sequence.
    Stop<public>():void = external {}

    # Stops the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    Stop<public>(Agent:agent):void = external {}

    # Go to the end and stop the sequence.
    GoToEndAndStop<public>():void = external {}

    # Go to the end and stop the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    GoToEndAndStop<public>(Agent:agent):void = external {}

    # Pauses the sequence.
    Pause<public>():void = external {}

    # Pauses the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    Pause<public>(Agent:agent):void = external {}

    # Toggles between `Play` and `Stop`.
    TogglePause<public>():void = external {}

    # Toggles between `Play` and `Stop`. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    TogglePause<public>(Agent:agent):void = external {}

    # Set the playback position (in frames) of the sequence.
    SetPlaybackFrame<public>(PlaybackFrame:int):void = external {}

    # Returns the playback position (in frames) of the sequence.
    GetPlaybackFrame<public>()<transacts>:int = external {}

    # Set the playback position (in time/seconds) of the sequence.
    SetPlaybackTime<public>(PlaybackTime:float):void = external {}

    # Returns the playback position (in time/seconds) of the sequence.
    GetPlaybackTime<public>()<transacts>:float = external {}

    # Set the playback rate of the sequence.
    SetPlayRate<public>(PlayRate:float):void = external {}

    # Returns the playback rate of the sequence.
    GetPlayRate<public>()<transacts>:float = external {}

    # Returns the total length (in seconds) of the sequence.
    GetSequenceLength<public>()<transacts>:float = external {}
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `StoppedEvent` | 止まったときに知らせる。最後まで流れたときも、途中で止めたときも来る。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Play` | 再生する。`Everyone`以外の設定では相手を渡す。 |
| `PlayReverse` | 逆向きに再生する。 |
| `Stop` | その場で止める。 |
| `GoToEndAndStop` | 最後の状態まで進めて止める。 |
| `Pause` | 一時停止する。 |
| `TogglePause` | 再生中なら止め、止まっていれば再生する。 |
| `SetPlaybackFrame` | 位置をフレームで決める。 |
| `GetPlaybackFrame` | 位置をフレームで返す。 |
| `SetPlaybackTime` | 位置を秒で決める。 |
| `GetPlaybackTime` | 位置を秒で返す。 |
| `SetPlayRate` | 再生の速さを決める。1.0が元の速さ。 |
| `GetPlayRate` | 再生の速さを返す。 |
| `GetSequenceLength` | 全体の長さを秒で返す。 |

## 関連
- [シーケンスと音の再生対象](../../../uefn/04_Gameplay_Platform/SequenceAndAudioDevices.md)
- [creative_prop](../creative_prop/README.md)
