# changing_booth_device

> 要約: ゲームの途中でアウトフィットを着替えられるブースです。入った人と出た人をVerseで受け取れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
待合室に置いて、始まる前に見た目を選んでもらうときに使います。着替え中の人は画面を見ていないので、試合の開始や敵の出現とぶつからないようにするのがVerseの役目です。

## 使い方
次の例は、スタートボタンが押されても、ブースの中に人がいる間は門を開けずに待ちます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

wait_for_booth_device := class(creative_device):

    @editable
    Booth:changing_booth_device = changing_booth_device{}

    @editable
    StartButton:button_device = button_device{}

    @editable
    StartGate:barrier_device = barrier_device{}

    @editable
    MaxWaitSeconds:float = 30.0

    var InsideCount:int = 0

    CountChangedEvent:event() = event(){}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            Booth.PlayerEnterEvent.Subscribe(OnEntered)
            Booth.PlayerExitEvent.Subscribe(OnExited)
        StartButton.InteractedWithEvent.Await()
        race:
            WaitUntilEmpty()
            Sleep(MaxWaitSeconds)
        StartGate.Disable()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    WaitUntilEmpty()<suspends>:void =
        loop:
            if (InsideCount <= 0):
                break
            CountChangedEvent.Await()

    OnEntered(Player:player):void =
        set InsideCount += 1
        CountChangedEvent.Signal()

    OnExited(Player:player):void =
        set InsideCount -= 1
        CountChangedEvent.Signal()
```

中の人数は、入るイベントと出るイベントで増減させて数えます。人数が変わるたびに`CountChangedEvent`を送り、待っている側は0人になったかを見直します。

いつまでも出てこない人がいると始まらないので、`race`で最大30秒と区切っています。

## 宣言
```verse
# Allows players to change their outfit in game!
changing_booth_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a `player` enters the changing booth device.
    PlayerEnterEvent<public>:listenable(player) = external {}

    # Signaled when a `player` exits the changing booth device.
    PlayerExitEvent<public>:listenable(player) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `PlayerEnterEvent` | `listenable(player)` | ブースに入ったプレイヤーを渡す。 |
| `PlayerExitEvent` | `listenable(player)` | ブースから出たプレイヤーを渡す。 |
