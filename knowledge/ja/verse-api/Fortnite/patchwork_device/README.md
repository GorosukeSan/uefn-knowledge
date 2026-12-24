# patchwork_device

> 要約: 音楽を組み立てるPatchworkデバイス16種類の、共通の親クラス。Verseからできるのは、有効と無効の切り替えだけ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices/Patchwork`

## 使いどころ
Patchworkは、デバイスをつないで音楽を作る仕組みです。音の並びやつなぎ方は、エディタの設定とケーブルで決めます。Verseは、それを場面に合わせて止めたり動かしたりする役です。

どの種類にも、固有の関数はありません。そのため、種類ごとに変数を分けず、親の`patchwork_device`の配列でまとめて受け取れます。

曲を1つ流すだけなら、[audio_player_device](../audio_player_device/README.md)の方が簡単です。

## 使い方
戦闘に入ったらドラムを足す、部屋を出たら全部止める、といった切り替えに使います。次の例では、`Devices`にどの種類のPatchworkデバイスでも入れられます。

```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Devices/Patchwork }
using { /Verse.org/Simulation }

# ボタンを押すたびに、並べた Patchwork デバイスをまとめて止めたり動かしたりする
patchwork_switch_device<public> := class(creative_device):

    @editable
    ToggleButton:button_device = button_device{}

    @editable
    Devices:[]patchwork_device = array{}

    var Playing:logic = true

    OnBegin<override>()<suspends>:void =
        Subscription := ToggleButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            Subscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        set Playing = if (Playing?) then false else true
        for (Device : Devices):
            if (Playing?):
                Device.Enable()
            else:
                Device.Disable()
```
（型チェック済み・v44.10）

テンポや音量を変える関数はVerseにありません。プレイ中に値を変えたい場合は、`value_setter_device`などを先につないでおき、Verseではそのデバイスを切り替えます。

## デバイスの種類
| 役割 | 型 | 何をするか |
| --- | --- | --- |
| リズムと音の並びを作る | `music_manager_device` | 共通のテンポ・キー・タイムラインを決める |
| リズムと音の並びを作る | `drum_sequencer_device` | ドラムの並びを作る |
| リズムと音の並びを作る | `note_sequencer_device` | メロディの並びを作る |
| リズムと音の並びを作る | `note_progressor_device` | 音をコード進行に合わせて移す |
| 音にする・鳴らす | `instrument_player_device` | 楽器の音で鳴らす |
| 音にする・鳴らす | `drum_player_device` | ドラムの音で鳴らす |
| 音にする・鳴らす | `omega_synthesizer_device` | 合成した音で鳴らす |
| 音にする・鳴らす | `speaker_device` | プレイヤーに聞こえるように出す |
| 音を変える | `distortion_effect_device` | 音をひずませる |
| 音を変える | `echo_effect_device` | 音にエコーをかける |
| 音を変える | `lfo_modulator_device` | ほかのデバイスの設定を、決まった周期で揺らす |
| 音を変える | `step_modulator_device` | ほかのデバイスの設定を、段階的に変える |
| 音を変える | `value_setter_device` | 合図が来たときに、ほかのデバイスの設定を変える |
| ほかの仕掛けとつなぐ | `note_trigger_device` | 音に合わせて、ほかの仕掛けへ合図を送る |
| digestに説明が無いもの | `cable_splitter_device` | 名前のほかに、役割の説明は無い |
| digestに説明が無いもの | `song_sync_device` | 名前のほかに、役割の説明は無い |

自作の音を楽器として使う手順は[AudioDevices](../../../uefn/03_UI_Presentation/AudioDevices.md)にあります。

## 宣言
```verse
# Base class for all Patchwork devices.
patchwork_device<public> := class<concrete>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

16種類とも、宣言は次の形です。中身はありません。
```verse
cable_splitter_device<public> := class<concrete><final>(patchwork_device):
song_sync_device<public> := class<concrete><final>(patchwork_device):
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | デバイスを有効にする。 |
| `Disable` | デバイスを無効にする。 |
