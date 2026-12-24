# player_movement_settings_device

> 要約: 走る・跳ぶなどの動き方の設定をひとまとめにして、好きなプレイヤーに付けたり外したりするデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「鬼だけ足が速い」「重い鎧の間は跳べない」のように、動き方の違う役を作るときに使います。速さなどの値は詳細パネルで決め、Verseは誰に付けるかだけを受け持ちます。付けた設定は、外すまで続きます。

数秒だけ速くするなら、終わりの時間が決められる[movement_modulator_device](../movement_modulator_device/README.md)が合います。値そのものを計算で変えたい場合は、キャラクターの移動のcomponentを直接書き換えます（[範囲に入っている間だけ速くする](../../../uefn/06_Samples/SpeedZone.md)）。

## 使い方
範囲の中にいる間だけ、「ぬかるみ」の動きにします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

mud_zone_device := class(creative_device):

    @editable
    MudZone:volume_device = volume_device{}

    # 遅い動きの設定を入れておく
    @editable
    MudMovement:player_movement_settings_device = player_movement_settings_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        MudMovement.RemoveFromAll()
        set Subscriptions = array:
            MudZone.AgentEntersEvent.Subscribe(OnEntered)
            MudZone.AgentExitsEvent.Subscribe(OnExited)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEntered(Agent:agent):void =
        MudMovement.AddTo(Agent)

    OnExited(Agent:agent):void =
        MudMovement.RemoveFrom(Agent)
```

始めに`RemoveFromAll`を呼んでいるのは、置いたままの設定だと、最初からプレイヤーが登録されていたためです（v44.00）。一部の人にだけ付けたいデバイスでは、先に全員から外しておきます。

### 2つ以上付いたとき
効くのは、登録されているデバイスのうち優先度がいちばん高い1つだけです。設定が足し合わされることはありません。同じ優先度なら、最後に付けた方が効きます。

これを使うと、「鬼の動き」の上に「ぬかるみ」を重ね、出たら`RemoveFrom`で鬼の動きへ戻す、ということができます。優先度は詳細パネルで決め、Verseからは`GetPriority`で読むだけです。

## 動きと注意点
- 付けられるのはプレイヤーとテストプレイヤーです。ガードや動物などのNPCには付きません。`AddTo`は失敗を返さないので、付いたかは`GetRegisteredAgents`で確かめます。
- `Disable`は、登録を残したまま効果だけを止めます。`Enable`すると、同じ人たちにまた効きます。全員の設定を一時的に切りたいときは、外して付け直すよりこちらが簡単です。

## 宣言
```verse
# Used to update the player character's movement settings on different movement mode.
player_movement_settings_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enables this device, allowing its properties to affect the registered player characters' movement.
    Enable<override>():void = external {}

    # Disables this device, revoking its change to the registered player characters.
    # Disabling this does not clear the list of registered players.
    Disable<override>():void = external {}

    # Succeeds if the object is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Adds the movement settings to the provided agent, activating if it is in the highest priority.
    #  * The highest priority device is applied to players and test players. Ties are broken by which is applied most recently.
    #  * Fails if the provided agent is unsupported including NPC agents like Guard, Wildlife or Custom NPCs.
    AddTo<public>(Agent:agent):void = external {}

    # Adds the movement settings to all the agents in the scene, activating if it is in the highest priority.
    #  * The highest priority device is applied to players and test players. Ties are broken by which is applied most recently.
    AddToAll<public>():void = external {}

    # Removes the movement settings from the provided agent.
    # Fails if the provided agent doesn't have the movement settings applied.
    RemoveFrom<public>(Agent:agent):void = external {}

    # Removes the movement settings from all the active agents.
    RemoveFromAll<public>():void = external {}

    # Returns the priority of the device, the active device in the highest priority will be applied to the provided agents.
    GetPriority<public>()<reads>:float = external {}

    # Returns the player agents registered to this device.
    GetRegisteredAgents<public>()<reads>:[]agent = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。登録済みの人に、また設定が効く。 |
| `Disable` | 無効にする。効果は止まるが、登録は残る。 |
| `IsEnabled` | 有効なら成功し、無効なら失敗する。 |
| `AddTo` | 渡した人に設定を付ける。優先度がいちばん高ければ効く。 |
| `AddToAll` | 全員に設定を付ける。優先度がいちばん高ければ効く。 |
| `RemoveFrom` | 渡した人から設定を外す。 |
| `RemoveFromAll` | 付いている全員から設定を外す。 |
| `GetPriority` | 優先度を返す。 |
| `GetRegisteredAgents` | 設定を付けたプレイヤーを返す。 |

## 関連
- [キャラクターの移動](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)
