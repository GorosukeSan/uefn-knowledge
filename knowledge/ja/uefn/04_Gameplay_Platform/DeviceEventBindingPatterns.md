# デバイス同士のイベントバインディングと発信者（agent）の受け渡し

> 要約: ボタンなどをつないだのに「誰に」が伝わらず、得点やテレポートが動かないときの対処を紹介します。全員に一斉に送りたい、ラウンドごとに処理を分けたい場合の方法もあります。
> 対象: UEFN v44.00 ／ 確かさ: 未検証（名前・型は digest の宣言。デバイスの設定と動きは v44.00 では確かめていない）

## 「誰に」が途中で消える

バインディングの信号には、agent（発信者）を持つものと持たないものがあります。スコアの付与やテレポートのように「誰に」が要る機能は、agentの無い信号をつないでも働きません。

このページの内容は、デバイスの設定と動きをv44.00ではまだ確認していません。

## つなぎ方

### 1. agentを渡せない関数は、トリガーを中継にする

Verseの関数にagentの引数が無くても、エディタのバインディングなら発信者つきで動く機能があります。その場合は`trigger_device`を1台置き、Verseから`Trigger(Agent)`を呼びます。あとは、目的の機能をそのトリガーの「トリガーされた時」につないであげます。

ただ、先に最新のdigestで、agentを取る版が足されていないか確かめてください。足されていれば中継は要りません。

### 2. 全員にagentつきで一斉に送る

プレイヤーカウンターの「カウントされた全プレイヤーを対象として送信」を起動すると、数えている人数ぶん、agentつきの信号が出ます。Verseでは`player_counter_device.TransmitForAllCounted()`です。

途中参加の人が数えられた瞬間にも信号が出ます。もし一斉送信のときだけ出したい場合は、「プレイヤーのカウント/除去時に送信」を「信号のみ」にします。

ちなみに、Verseで書けるなら`GetCountedAgents()`か`GetPlayers()`を`for`で回すほうがシンプルです。

次は、1と2をVerseから呼ぶ例です（型チェック済み・v44.00）。

```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

relay_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    # 目的の機能は、このトリガーの「トリガーされた時」につないでおく
    @editable
    Relay:trigger_device = trigger_device{}

    @editable
    Counter:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        PressSubscription := StartButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            PressSubscription.Cancel()
        Sleep(Inf)

    OnPressed(Presser:agent):void =
        Relay.Trigger(Presser)
        Counter.TransmitForAllCounted()
```

ボタンを押した人を中継のトリガーへ渡し、続けて全員分の信号を出しています。どちらも、受け取り側の機能はエディタでつないでおきます。

### 3. トリガーの遅延中に複数人が起動したとき

トリガーの遅延を0秒より大きくすると、待っている間に2人目が起動する可能性があります。このときの扱いは、「遅延されたトリガーの発信者の選別」で決まります。

| 設定 | 発信者になる人 |
|---|---|
| 最初 | 最初の1人 |
| 最後 | 最後の1人 |
| 待機 | 待っている間に起動した全員 |

全員に効かせたい仕掛けは「待機」にしましょう。

### 4. ラウンドごとに別の処理を起動する

ラウンド設定デバイスの「ラウンド」に番号を入れると、その番号のラウンドのときだけ`RoundBeginEvent`が出ます。ラウンドの数だけ置けば、ラウンドごとに別の処理へ分けられます。

Verseで分けたい場合は、ラウンド番号を読みます（[PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)）。

## やってしまいがちなこと

agentの無い信号を、「誰に」が要る機能につないでしまうことです。反応しないときは、まず信号がagentを持っているかを確認してみてください。

## 確認したこと
- 未検証: 関数名と型名はdigestの宣言で確かめています。デバイスの設定と動きは、v44.00では確かめていません。
- 型チェック済み（v44.00）: 中継のトリガーと一斉送信を呼ぶコード例。

## 関連
- [ClassicDeviceBehaviorNotes](ClassicDeviceBehaviorNotes.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
