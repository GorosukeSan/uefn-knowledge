# input_trigger_device

> 要約: プレイヤーがキーやボタンを押したこと、離したことを、押していた秒数と一緒に受け取るデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
必殺技、合図、長押しでの帰還のように、近くに物が無くてもキー1つで起こしたい操作に使います。どの入力に反応するかはエディタの*Creative Input*で選び（元の設定では「カスタム6(インタラクト)」、*Custom 6 (Interact)*）、Verseからは変えられません。操作の種類だけデバイスを置きます。

決まった場所で押してもらう操作なら、[button_device](../button_device/README.md)のほうが案内も一緒に出ます。ジャンプやしゃがむのような操作を横から見るだけなら、デバイスを置かずに[player_input](../../Verse/player_input/README.md)で受け取れます。元の操作を止めたいときは、こちらのデバイスで「入力を消費」（*Consume Input*）をオンにします。

## 使い方
押した瞬間は`PressedEvent`、離した瞬間は`ReleasedEvent`で届きます。次の例は、キーを3秒押し続けると拠点へ戻るデバイスです。途中で離すと取り消しになります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

return_to_base_device := class(creative_device):

    @editable
    Input:input_trigger_device = input_trigger_device{}

    # 拠点に置いたテレポーター
    @editable
    BaseTeleporter:teleporter_device = teleporter_device{}

    @editable
    HoldSeconds:float = 3.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{Input.PressedEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        spawn{ReturnAfterHold(Agent)}

    ReturnAfterHold(Agent:agent)<suspends>:void =
        HeldToEnd := race:
            block:
                Sleep(HoldSeconds)
                true
            block:
                WaitRelease(Agent)
                false
        if (HeldToEnd?):
            BaseTeleporter.Teleport(Agent)

    # 本人が離すまで待つ
    WaitRelease(Agent:agent)<suspends>:void =
        loop:
            Released := Input.ReleasedEvent.Await()
            if (Released(0) = Agent):
                break
```

「3秒たつ」と「本人が離す」を`race`で競わせて、先に終わったほうの`logic`を受け取っています。`ReleasedEvent`はほかの人が離したときにも届くので、`loop`の中で本人かどうかを比べています。

離した後に技の強さを決めるだけなら、待つ処理は要りません。`ReleasedEvent`が押していた秒数を渡してくれるので、受け取る関数を`OnReleased(Agent:agent, HeldSeconds:float):void`と書いて、秒数で分けます。

### 使える人を絞りたいとき
`Register`と`Unregister`で、登録プレイヤーの一覧に人を出し入れします。登録をどう扱うかは、エディタの「登録されたプレイヤーの挙動」（*Registered Player Behavior*）で決まります。登録した人だけに使わせるなら「登録を要求」（*Require Registered*）、登録した人を外すなら「登録を無視」（*Ignore Registered*）です。デフォルトの「登録を追加」（*Add Registered*）では、登録していない人も条件に合えば使えます。区画に入っている間だけ使える形は、[入力・インタラクトのデバイス](../../../uefn/04_Gameplay_Platform/InputAndInteractionDevices.md)にサンプルがあります。

## 動きと注意点
- `PressedEvent`を受けた関数の中ですぐに`IsHeld`を調べると、v44.00では失敗しました。「まだ押しているか」は、少し待ってから調べます。
- 無効の間は入力を受け付けず、HUDの案内も出ません。
- キーの割り当ては、プレイヤーが自分の設定で変えられます。説明文に「Eキー」のように決め打ちで書かないようにしましょう。

## 宣言
```verse
# Used to listen for the player activating or releasing certain inputs.
# The input is defined by the *Input* option.
# Players can configure the key for the input in the Creative Input Actions section of the Keyboard Settings.
input_trigger_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    # An Input Trigger will listen for inputs from players that meet the device requirements.
    Enable<public>():void = external {}

    # Disables this device.
    # A disabled Input Trigger will not listen for inputs
    # and will never show on the HUD.
    Disable<public>():void = external {}

    # Signaled when the tracked input is pressed by an `agent`.
    # Sends the `agent` that pressed the input.
    PressedEvent<public>:listenable(agent) = external {}

    # Signaled when the tracked input is released by an `agent`.
    # Sends the `agent` that released the input.
    # Sends the `float` duration that the input was held.
    ReleasedEvent<public>:listenable(tuple(agent, float)) = external {}

    # Adds `Agent` to the registered player list.
    # *Registered Player Behavior* determines whether registered players meet the device requirements.
    Register<public>(Agent:agent):void = external {}

    # Removes `Agent` from the registered player list.
    # *Registered Player Behavior* determines whether registered players meet the device requirements.
    Unregister<public>(Agent:agent):void = external {}

    # Clears the list of registered players.
    # *Registered Player Behavior* determines whether registered players meet the device requirements.
    UnregisterAll<public>():void = external {}

    # Succeeds if `Agent` is currently holding the input.
    IsHeld<public>(Agent:agent)<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `PressedEvent` | `listenable(agent)` | 押した瞬間に届く。押した人を渡す。 |
| `ReleasedEvent` | `listenable(tuple(agent, float))` | 離した瞬間に届く。離した人と、押していた秒数を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 条件を満たすプレイヤーの入力を受け付ける。 |
| `Disable` | 入力を受け付けず、HUDにも出さない。 |
| `Register` | 登録プレイヤーの一覧に加える。 |
| `Unregister` | 登録プレイヤーの一覧から外す。 |
| `UnregisterAll` | 登録プレイヤーの一覧を空にする。 |
| `IsHeld` | その人が今押している間だけ成功する。 |

## 関連
- [入力・インタラクトのデバイスとcomponent](../../../uefn/04_Gameplay_Platform/InputAndInteractionDevices.md)
- [入力トリガー（learn.gorosuke.net）](https://learn.gorosuke.net/device/signal/input-trigger/)
