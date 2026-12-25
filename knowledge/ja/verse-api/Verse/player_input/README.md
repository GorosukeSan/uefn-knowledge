# player_input

> 要約: プレイヤー1人分の操作を受け取る窓口です。ジャンプやしゃがみなどの操作のイベントを取り出し、メニュー用のキー操作の有効・無効を切り替えます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Input`

## 使いどころ
「しゃがむボタンで合図を出す」「長押しで力をためる」「メニューの中だけEキーでタブを送る」のように、キャラクターの操作や決まったキーに自分の処理を足したいときに使います。

受け取るのはキーの名前ではなく、`Jump`や`NextTab`のような操作の名前（[input_action](../input_action/README.md)）です。プレイヤーがキーの設定を変えていても、パッドで遊んでいても、同じコードで受け取れます。

元の操作を止めたいときや、一覧に無いボタンを使いたいときは、レベルに置く[input_trigger_device](../../Fortnite/input_trigger_device/README.md)の方を調べてください。`player_input`のイベントは、操作されたことを知らせるだけで、ジャンプなどの動き自体は止めません。

## 使い方
しゃがむ操作をするたびに合図を出すデバイスです。途中から入った人にも、同じ処理を始めます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Input/Character }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Input }
using { /Verse.org/Simulation }

crouch_signal_device := class(creative_device):

    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)
        for (Player : Playspace.GetPlayers()):
            OnPlayerAdded(Player)

    OnPlayerAdded(Player:player):void =
        spawn{WatchPlayer(Player)}

    WatchPlayer(Player:player)<suspends>:void =
        race:
            WatchCrouch(Player)
            WaitUntilLeft(Player)

    WatchCrouch(Player:player)<suspends>:void =
        Input := WaitForInput(Player)
        CrouchEvents := Input.GetInputEvents(Crouch)
        loop:
            CrouchEvents.BeginDetectEvent.Await()
            Print("合図!")

    # 取れるまで待つ
    WaitForInput(Player:player)<suspends>:player_input =
        loop:
            if (Input := GetPlayerInput[Player]):
                return Input
            Sleep(0.5)

    WaitUntilLeft(Player:player)<suspends>:void =
        loop:
            Sleep(1.0)
            if (not GetPlayspace().GetPlayers().Find[Player]):
                break
```

流れは3つに分かれます。`GetPlayerInput[Player]`で窓口を取り、`GetInputEvents(Crouch)`でその操作のイベントを取り、押した瞬間を待ちます。

`GetPlayerInput[]`は、参加した直後には失敗することがあります。1回であきらめると、その人の操作だけずっと受け取れなくなるので、取れるまで繰り返しています。

島を出た人の処理は、`race`のもう一方の`WaitUntilLeft`が終わらせます。`Subscribe`で受ける場合は、返ってきた`cancelable`を持っておき、同じタイミングで`Cancel()`してください。

## 入力マッピング
操作のイベントは、その操作を含む入力マッピングが有効な間だけ届きます。ジャンプやしゃがみなど、キャラクターの操作は最初から有効です。

一方、`/Verse.org/Input/UI`のメニュー用の操作は最初は無効です。`AddInputMapping`で有効にし、使い終わったら`RemoveInputMapping`で外します。登録したのに届かないときは、まずここを疑ってください。書き方は[AddInputMapping](AddInputMapping.md)にまとめました。

## 今の入力方法
`PreferredInputMethod`で、今キーボード・パッド・タッチのどれで遊んでいるかが分かります。「Eキーを押す」のような案内の文を出し分けるときに使います。値は、遊んでいる途中で持ち替えると変わります。

`AvailableInputDevices`は「つながっている機器」です。デスクトップでは`Keyboard`と`Mouse`がいつも`true`なので、今使っている物の判定には向きません。

## 動きと注意点
- `GetInputEvents`は失敗コンテキストの中では呼べません。`if`の条件には`GetPlayerInput[]`だけを書き、`then`の中で呼びます。
- キャラクターの操作のマッピングは外さないでください。`TraversalMapping`を一度加えてから外すと、届いていたイベントが止まるだけでなく、組み込みのジャンプも効かなくなりました（v44.00）。
- `/UnrealEngine.com/ControlInput`にも同じ名前の型がありますが、非推奨です。`using`は`/Verse.org/Input`にします。

### Subscribe・AddMapping（実験的）
`Subscribe`は、操作を[scene_event](../scene_event/README.md)として`entity`へ届ける新しい受け取り方です。優先度の高い受け手が`true`を返すと、低い受け手には届かないので、メニューとゲーム操作で同じボタンを取り合う場面を整理できます。

届けるには`AddMapping`も必要で、`Subscribe`だけではイベントが来ません。どちらも`cancelable`を返すので、終わるときに`Cancel()`します。v44.10では`@experimental`が付いていて、使った島は公開できません（[使い方と制限](../../../uefn/02_SceneGraphDesign/SceneGraphInputSubscription.md)）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# The per-player input manager. Get one for a player with 'GetPlayerInput', then use it to:   * Turn input mappings on or off for that player with 'AddInputMapping' / 'RemoveInputMapping'.   * Get the 'input_events' object for an 'input_action' with 'GetInputEvents', and subscribe to its events to react to that input. An input_action only generates events for a player while at least one input_mapping that references it is active on that player.
player_input<native><public> := class:
    # Adds the given input_mapping to the player, enabling the input_actions within it to be processed and execute events.
    AddInputMapping<native><public>(InputMapping:input_mapping):void

    # Removes the given input_mapping from the player, which will disable the input_actions within it from being processed and prevent them from executing events.
    RemoveInputMapping<native><public>(InputMapping:input_mapping):void

    # Returns the input_events for this action. Subscribe during server setup; a handler marked <predicts> can also run on clients.
    GetInputEvents<native><public>(ActionToBind:input_action(t) where t:type):input_events(t)

    # The player's current preferred input method, updated when the player switches between keyboard/mouse, gamepad, or touch.
    var<internal> PreferredInputMethod<native><public>:input_method = external {}

    # The set of input devices currently available to the player, updated at runtime as devices connect or disconnect.
    var<internal> AvailableInputDevices<native><public>:available_input_devices = external {}

    @available {MinUploadedAtFNVersion := 4400}
    @experimental
    # Subscribes E to receive input_event scene events for this player's input actions. Delivery is in descending Priority order; entries with equal Priority receive events in subscription order. A component that returns true from its OnReceive consumes the event and stops delivery to lower-priority subscribers. See InputPriorities for the predefined priority bands.
    # The subscription lasts until it is cancelled. While E is not in the scene it receives no events; once it is back in the scene it receives them again, without subscribing again.
    Subscribe<public>(E:entity, Priority:rational)<transacts>:cancelable = external {}

    @available {MinUploadedAtFNVersion := 4400}
    @experimental
    # Enables InputMapping and the input_actions within it for evaluation. Each call is one hold on the mapping; it stays enabled until every hold is released. Canceling the returned cancelable releases this call's hold only. RemoveInputMapping does not release these holds.
    AddMapping<public>(InputMapping:input_mapping)<transacts>:cancelable = external {}
```

## 関連
- [input_events（イベントの選び方と長押し）](../input_events/README.md)
- [メニュー表示中の入力](../../../uefn/03_UI_Presentation/MenuInputMapping.md)
- [learn: 操作を受け取る](https://learn.gorosuke.net/input-camera/input/player-input/)
