# prop_o_matic_manager_device

> 要約: Prop-o-Matic 武器の機能と、プレイヤーが使ったときのゲームの反応をカスタマイズするデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `BeginEnteringDisguiseEvent` | `BeginEnteringDisguiseEvent<public>:listenable(agent) = external {}` | `agent` が変装を始めたときに通知する。変装を始めた `agent` を送る。 |
| `FinishEnteringDisguiseEvent` | `FinishEnteringDisguiseEvent<public>:listenable(agent) = external {}` | `agent` が変装し終えたときに通知する。変装し終えた `agent` を送る。 |
| `ExitingDisguiseEvent` | `ExitingDisguiseEvent<public>:listenable(agent) = external {}` | `agent` が変装を解いたときに通知する。変装を解いた `agent` を送る。 |
| `PingPlayerPropEvent` | `PingPlayerPropEvent<public>:listenable(agent) = external {}` | プレイヤーが化けた prop に ping が打たれたときに通知する。ping を打たれた `agent` を送る。 |
| `PingAllPlayerPropsEvent` | `PingAllPlayerPropsEvent<public>:listenable(tuple()) = external {}` | プレイヤーが化けたすべての prop に ping が打たれたときに通知する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `SetPingProps` | プロップのピンのオン・オフを切り替える。 |
| `SetPingFrequency` | ピンの間隔（時間）を調整する。 |
| `SetShowPropsRemaining` | UI に残りのプロップ数を表示するかどうかを切り替える。 |
| `SetShowPropPingCooldown` | プロップのピンのクールダウン表示のオン・オフを切り替える。 |
| `PingPlayerProps` | 現在プロップとして隠れているすべてのプレイヤーを手動でピンする。 |
| `PingPlayerProp` | プロップになっている指定プレイヤーを手動でピンする。 |
| `IsPlayerProp` | 指定したプレイヤーが現在プロップとして隠れているかを返す。失敗することがある（`<decides>`）。 |
