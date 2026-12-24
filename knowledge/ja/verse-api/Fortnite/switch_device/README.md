# switch_device

> 要約: オンとオフの状態を覚えておくスイッチです。プレイヤーの操作でも、コードからでも切り替えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
電源やレバーのように、「今どちらか」が後から必要になる仕掛けに使います。押した瞬間だけ分かればいいなら[button_device](../button_device/README.md)の方が簡単です。`logic`の変数で状態を持つのと違い、操作の案内、時間で戻る動き、保存までデバイスが受け持ちます。

## 使い方
切り替わった瞬間は`TurnedOnEvent`と`TurnedOffEvent`で受け、今の状態は`GetCurrentState[]`で読みます。オンなら成功、オフなら失敗です。

次の例は、発電機のスイッチがオンの間だけ門を開けます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

power_gate_device := class(creative_device):

    @editable
    PowerSwitch:switch_device = switch_device{}

    @editable
    Gate:barrier_device = barrier_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            PowerSwitch.TurnedOnEvent.Subscribe(OnTurnedOn)
            PowerSwitch.TurnedOffEvent.Subscribe(OnTurnedOff)
        # 最初の状態に門を合わせる
        if (PowerSwitch.GetCurrentState[]):
            Gate.Disable()
        else:
            Gate.Enable()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnTurnedOn(Agent:agent):void =
        Gate.Disable()

    OnTurnedOff(Agent:agent):void =
        Gate.Enable()
```

始めに`GetCurrentState[]`で門をそろえているのは、イベントが切り替わったときにしか届かないからです。最初からオンのスイッチを置いた場合、この処理が無いと、門が閉じたままになります。

### コードから切り替える
誰の操作かを伝えるなら`TurnOn(Agent)`・`TurnOff(Agent)`・`ToggleState(Agent)`、値を決めて入れるだけなら`SetState(true)`です。前の3つは、v44.00で`TurnedOnEvent`や`TurnedOffEvent`も1回ずつ届きました。

### 時間がたったら元に戻す
`SetStateResetTime(秒)`を設定しておくと、切り替えてからその秒数で元に戻ります。秒数は、デバイス側で決まっている最小と最大の間に収められます。あと何秒かは`GetCurrentResetTime()`で読めます。変えた秒数が効くのは次に切り替えたときからで、もう動いている分には効きません。`0.0`を渡すと、戻る動きが無くなります。

### 1人ずつ別の状態にする
*Store State Per Player*を*Yes*にすると、状態が人ごとに分かれます。この場合は`GetCurrentState[Agent]`と`SetState(Agent, …)`を使います。残り秒数も`GetCurrentResetTime(Agent)`で読みます。`Agent`を渡さない方は、*Yes*のときは`-1.0`を返す関数だとdigestに書かれています。

*No*のときは、`Agent`を渡しても全体の状態が変わります。v44.00では、1人に`SetState(Agent, true)`を呼ぶと、全体の状態もオンになりました。`SetStateResetTime(Agent, …)`で1人に設定した秒数も、全体とほかの人の`GetStateResetTime`で同じ値が読めました。どちらの設定かは`IsStatePerAgent[]`で調べます。

## 動きと注意点
- 無効の間に`TurnOn(Agent)`や`SetState(true)`を呼んでも、オフのままでした（v44.00）。
- `GetCurrentResetTime()`と`GetStateResetTime()`は、戻る時間を使っていないときに`-1.0`を返します。残り秒数を画面に出すなら、先に0以上かを確かめてください。`GetCurrentResetTime`は`if`の条件の中では呼べないので、変数で受けてから比べます。
- `CheckState(Agent)`を呼ぶと、今の状態に応じて`IfOnWhenCheckedEvent`か`IfOffWhenCheckedEvent`のどちらかが届きます。エディタでほかのデバイスをつないでいるときの分岐に使うもので、Verseの中だけなら`GetCurrentState[]`で足ります。

## 宣言
```verse
# Used to allow agents to turn other linked devices on/off or other custom state changes.
switch_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the switch is turned on by the specified `agent`.
    # Sends the `agent` that turned on the device.
    TurnedOnEvent<public>:listenable(agent) = external {}

    # Signaled when the switch is turned off by the specified `agent`.
    # Sends the `agent` that turned off the device.
    TurnedOffEvent<public>:listenable(agent) = external {}

    # Signaled if the switch is on when the state is checked.
    IfOnWhenCheckedEvent<public>:listenable(tuple()) = external {}

    # Signaled if the switch is off when the state is checked.
    IfOffWhenCheckedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the switch state is saved.
    StateSaveEvent<public>:listenable(tuple()) = external {}

    # Signaled when the switch state changes.
    StateChangesEvent<public>:listenable(tuple()) = external {}

    # Signaled when the switch state is loaded by the specified `agent`.
    # Sends the `agent` that loaded the state on the device.
    StateLoadEvent<public>:listenable(agent) = external {}

    # Signaled when the persistent data is cleared by the specified `agent`.
    # Sends the `agent` that cleared persistent data on the device.
    ClearEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Turns on this device with `Agent` acting as the instigator of the action.
    TurnOn<public>(Agent:agent):void = external {}

    # Turns off the device with `Agent` acting as the instigator of the action.
    TurnOff<public>(Agent:agent):void = external {}

    # Toggles between `TurnOn` and `TurnOff` with `Agent` acting as the instigator of the action.
    ToggleState<public>(Agent:agent):void = external {}

    # Loads the device state with `Agent` acting as the instigator of the action.
    LoadState<public>(Agent:agent):void = external {}

    # Saves the device state with `Agent` acting as the instigator of the action.
    SaveState<public>(Agent:agent):void = external {}

    # Loads the device state for all players.
    LoadStateForAll<public>():void = external {}

    # Saves the device state for all players
    SaveStateForAll<public>():void = external {}

    # Checks the device state with `Agent` acting as the instigator of the action.
    CheckState<public>(Agent:agent):void = external {}

    # Clears persistence data for `Agent`.
    ClearPersistenceData<public>(Agent:agent):void = external {}

    # Clears persistence data for all `agent`s.
    ClearAllPersistenceData<public>():void = external {}

    # Succeeds if the current state of this switch is on, fails otherwise. Use this overload  of `GetCurrentState` when this device has *Store State Per Player* set to *Yes*.
    GetCurrentState<public>(Agent:agent)<transacts><decides>:void = external {}

    # Succeeds if the current state of this switch is on, fails otherwise. Use this overload  of `GetCurrentState` when this device has *Store State Per Player* set to *No*.
    GetCurrentState<public>()<transacts><decides>:void = external {}

    # Query whether this device has a single global on/off state, or has a personalized on/off state for each individual agent.
    IsStatePerAgent<public>()<transacts><decides>:void = external {}

    # Sets the *Interaction Time* required to activate this device (in seconds).
    SetInteractionTime<public>(Time:float):void = external {}

    # Returns the *Interaction Time* required to activate this device (in seconds).
    GetInteractionTime<public>()<transacts>:float = external {}

    # Sets the *Turn On Text* to be displayed to a user when the switch is currently off, and offers an interaction to switch it on. Clamped to 150 characters.
    SetTurnOnInteractionText<public>(Text:message):void = external {}

    # Sets the *Turn Off Text* to be displayed to a user when the switch is currently on, and offers an interaction to switch it off. Clamped to 150 characters.
    SetTurnOffInteractionText<public>(Text:message):void = external {}

    # Sets the state of the switch to a specific value for a specific `Agent`.
    #  Use when the device has *Store State Per Player* set to *Yes*.
    SetState<public>(Agent:agent, State:logic):void = external {}

    # Sets the state of the switch to a specific value.
    #  Use when the device has *Store State Per Player* set to *No*.
    SetState<public>(State:logic):void = external {}

    # Updates the *State Reset Time* for the device, in seconds, clamped to the Min and Max defined in the device.
    #  This will not apply to any state reset timers currently in effect.
    #  Set to 0.0 to disable the State Reset Time. Set to less than 0.0 to reset to default.
    SetStateResetTime<public>(Time:float):void = external {}

    # Updates the *State Reset Time* for the device, in seconds,for a specific player (if *Store State Per Player* is *Yes*), clamped to the Min and Max defined in the device.
    #  This will not apply to any state reset timers currently in effect.
    #  Set to 0.0 to disable the State Reset Time. Set to less than 0.0 to reset to default.
    SetStateResetTime<public>(Agent:agent, Time:float):void = external {}

    # Returns the value of *State Reset Time*, in seconds, for the device. Returns -1.0 if *State Reset Time* is not used.
    GetStateResetTime<public>()<transacts>:float = external {}

    # Returns the value of *State Reset Time*, in seconds, for the device, for a specific player. Returns -1.0 if *State Reset Time* is not used.
    GetStateResetTime<public>(Agent:agent)<transacts>:float = external {}

    # Returns the time, in seconds, before the switch will reset itself to default.
    #  Returns -1.0 if *Store State Per Player* is *Yes* or if  there is no active reset timer.
    GetCurrentResetTime<public>():float = external {}

    # Returns the time, in seconds, before the switch will reset itself to default for *Agent*.
    #  Returns -1.0 if there is no active reset timer.
    GetCurrentResetTime<public>(Agent:agent):float = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `TurnedOnEvent` | `listenable(agent)` | オンになったときに届く。切り替えた人を渡す。 |
| `TurnedOffEvent` | `listenable(agent)` | オフになったときに届く。切り替えた人を渡す。 |
| `IfOnWhenCheckedEvent` | `listenable(tuple())` | `CheckState`を呼んだとき、オンなら届く。 |
| `IfOffWhenCheckedEvent` | `listenable(tuple())` | `CheckState`を呼んだとき、オフなら届く。 |
| `StateSaveEvent` | `listenable(tuple())` | 状態を保存したときに届く。 |
| `StateChangesEvent` | `listenable(tuple())` | 状態が変わったときに届く。 |
| `StateLoadEvent` | `listenable(agent)` | 保存した状態を読み込んだときに届く。読み込んだ人を渡す。 |
| `ClearEvent` | `listenable(agent)` | 保存データを消したときに届く。消した人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 使えるようにする。 |
| `Disable` | 使えないようにする。 |
| `TurnOn` | `Agent`の操作としてオンにする。 |
| `TurnOff` | `Agent`の操作としてオフにする。 |
| `ToggleState` | `Agent`の操作としてオンとオフを入れ替える。 |
| `LoadState` | `Agent`の操作として、保存した状態を読み込む。 |
| `SaveState` | `Agent`の操作として、今の状態を保存する。 |
| `LoadStateForAll` | 全員分の状態を読み込む。 |
| `SaveStateForAll` | 全員分の状態を保存する。 |
| `CheckState` | 今の状態を調べて、オンかオフのイベントを送る。 |
| `ClearPersistenceData` | `Agent`の保存データを消す。 |
| `ClearAllPersistenceData` | 全員の保存データを消す。 |
| `GetCurrentState` | オンなら成功し、オフなら失敗する。 |
| `IsStatePerAgent` | 状態が人ごとに分かれていれば成功する。 |
| `SetInteractionTime` | 操作に必要な秒数を設定する。 |
| `GetInteractionTime` | 操作に必要な秒数を返す。 |
| `SetTurnOnInteractionText` | オフのときに出る案内の文を設定する（150文字まで）。 |
| `SetTurnOffInteractionText` | オンのときに出る案内の文を設定する（150文字まで）。 |
| `SetState` | オンかオフかを値で設定する。 |
| `SetStateResetTime` | 元の状態に戻るまでの秒数を設定する。`0.0`で戻らない。負の数で最初の設定に戻す。 |
| `GetStateResetTime` | 元の状態に戻るまでの秒数の設定を返す。使っていなければ`-1.0`。 |
| `GetCurrentResetTime` | あと何秒で元に戻るかを返す。戻る時間を使っていなければ`-1.0`。 |
