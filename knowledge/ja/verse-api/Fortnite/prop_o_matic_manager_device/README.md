# prop_o_matic_manager_device

> 要約: 物に化ける武器「Prop-O-Matic」のルールを決めるデバイスです。化けた人の位置を知らせるタイミングも変えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
プロップハントのように、物に化けて隠れるゲームに使います。決まった場所に隠れさせるなら[hiding_prop_device](../hiding_prop_device/README.md)です。

このデバイスはルールを決めるだけで、武器は配りません。隠れる側には[item_granter_device](../item_granter_device/README.md)などでProp-O-Maticを渡しておきます。

## 使い方
隠れる側が有利すぎると終わらないので、時間がたつほど見つけやすくします。次の例は、最初の60秒は知らせず、その後は20秒ごと、残りわずかになったら5秒ごとに位置を知らせます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

prop_hunt_pace_device := class(creative_device):

    @editable
    Manager:prop_o_matic_manager_device = prop_o_matic_manager_device{}

    @editable
    QuietSeconds:float = 60.0

    @editable
    MiddleSeconds:float = 120.0

    OnBegin<override>()<suspends>:void =
        Manager.SetShowPropsRemaining(true)
        Manager.SetPingProps(false)
        Sleep(QuietSeconds)
        Manager.SetPingFrequency(20.0)
        Manager.SetPingProps(true)
        Sleep(MiddleSeconds)
        Manager.SetPingFrequency(5.0)
```

ピンは、化けている人の居場所を探す側に知らせる合図です。`SetPingProps`で自動のピンを使うかどうか、`SetPingFrequency`で間隔を決めます。

### 決まったときだけ知らせる
自動のピンを切っておき、コードから出すこともできます。全員なら`PingPlayerProps`、1人だけなら`PingPlayerProp(Agent)`です。化けていない人に出しても意味がないので、`IsPlayerProp[Agent]`で調べてから呼ぶと、対象を絞れます。

## 動きと注意点
- 化けるときのイベントは2つあります。始めた瞬間の`BeginEnteringDisguiseEvent`と、化け終わった`FinishEnteringDisguiseEvent`です。隠れた人数を数えるなら、後の方と`ExitingDisguiseEvent`を組にします。

## 宣言
```verse
# Allows customization of the Prop-o-Matic weapon functions and how the game reacts to players using it.
prop_o_matic_manager_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` begins entering a disguise.
    # Sends the `agent` that began entering the disguise.
    BeginEnteringDisguiseEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` finishes entering a disguise.
    # Sends the `agent` that finished entering the disguise.
    FinishEnteringDisguiseEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits a disguise.
    # Sends the `agent` that exited the disguise.
    ExitingDisguiseEvent<public>:listenable(agent) = external {}

    # Signaled when a player prop has been pinged.
    # Sends the `agent` that was pinged.
    PingPlayerPropEvent<public>:listenable(agent) = external {}

    # Signaled when all player props have been pinged.
    PingAllPlayerPropsEvent<public>:listenable(tuple()) = external {}

    # Toggle Pinging props on/off.
    SetPingProps<public>(On:logic):void = external {}

    # Adjust the ping time.
    SetPingFrequency<public>(Time:float):void = external {}

    # Toggle showing the props remaining on the UI.
    SetShowPropsRemaining<public>(On:logic):void = external {}

    # Toggle showing the prop ping cooldown.
    SetShowPropPingCooldown<public>(On:logic):void = external {}

    # Manually ping all players that are currently hiding as props.
    PingPlayerProps<public>():void = external {}

    # Manually ping a specific player if they are currently a prop.
    PingPlayerProp<public>(Agent:agent):void = external {}

    # Returns whether a player is currently hiding or not.
    IsPlayerProp<public>(Agent:agent)<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `BeginEnteringDisguiseEvent` | `listenable(agent)` | 化け始めた人を渡す。 |
| `FinishEnteringDisguiseEvent` | `listenable(agent)` | 化け終わった人を渡す。 |
| `ExitingDisguiseEvent` | `listenable(agent)` | 元の姿に戻った人を渡す。 |
| `PingPlayerPropEvent` | `listenable(agent)` | ピンで位置を知らせられた人を渡す。 |
| `PingAllPlayerPropsEvent` | `listenable(tuple())` | 化けている全員にピンが出たときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetPingProps` | 自動のピンを使うかを決める。 |
| `SetPingFrequency` | 自動のピンの間隔を決める。 |
| `SetShowPropsRemaining` | 残っている人数を画面に出すかを決める。 |
| `SetShowPropPingCooldown` | 次のピンまでの時間を画面に出すかを決める。 |
| `PingPlayerProps` | 化けている全員にピンを出す。 |
| `PingPlayerProp` | 渡した人が化けていれば、ピンを出す。 |
| `IsPlayerProp` | 渡した人が化けていれば成功する。 |
