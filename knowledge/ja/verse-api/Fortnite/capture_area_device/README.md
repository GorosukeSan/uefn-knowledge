# capture_area_device

> 要約: 入ったプレイヤーで効果を起こすエリア。チームで占領したり、持っている間に点を入れたり、アイテムを届ける場所にしたりできる。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to create a zone that can trigger effects once players enter it. Can be set up to be capturable by a team, to provide a score while held, or to require a specific item as a drop-off.
capture_area_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` enters this device area.
    # Sends the `agent` that entered this device area.
    AgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits this device area.
    # Sends the `agent` that exited this device area.
    AgentExitsEvent<public>:listenable(agent) = external {}

    # Signaled when the first `agent` enters this device area.
    # Sends the `agent` that entered this device area.
    FirstAgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when the last `agent` exits this device area.
    # Sends the `agent` that exited this device area.
    LastAgentExitsEvent<public>:listenable(agent) = external {}

    # Signaled when this device is contested.
    # Sends the `agent` that is contesting this device.
    AreaIsContestedEvent<public>:listenable(agent) = external {}

    # Signaled when this device is scored.
    # Sends the `agent` that scored this device.
    AreaIsScoredEvent<public>:listenable(agent) = external {}

    # Signaled when this device control change starts.
    # Sends the `agent` that is triggering this device control change.
    ControlChangeStartsEvent<public>:listenable(agent) = external {}

    # Signaled when this device control changes.
    # Sends the `agent` that triggered this device control change.
    ControlChangeEvent<public>:listenable(agent) = external {}

    # Signaled when this device enters the neutralized state.
    # Sends the `agent` that was responsible for neutralizing the area (the player in the area at the time of neutralization, prioritized by the one who has been in the area the longest), if one exists.
    NeutralizeEvent<public>:listenable(?agent) = external {}

    # Signaled when an item is consumed by this device.
    # Sends the `agent` that provided the item to this device.
    ItemIsConsumedEvent<public>:listenable(agent) = external {}

    # Signaled when an item is delivered to this device.
    # Sends the `agent` that delivered the item to this device.
    ItemIsDeliveredEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Toggles between `Enable` and `Disable`.
    ToggleEnabled<public>():void = external {}

    # Allows this device to be captured.
    AllowCapture<public>():void = external {}

    # Disallows this device from being captured.
    DisallowCapture<public>():void = external {}

    # Toggles between `AllowCapture` and `DisallowCapture`.
    ToggleCaptureAllowed<public>():void = external {}

    # Resets control of this device for all teams.
    (/Fortnite.com/Devices/capture_area_device:)Reset<public>():void = external {}

    # Gives control of this device to the capturing `agent`'s team.
    GiveControl<public>(Agent:agent):void = external {}

    # Clears control of this device for all teams.
    Neutralize<public>():void = external {}

    # The current capture progress of the capture area.
    # As a team captures the area, the value will increase from 0.0 to 1.0, with 1.0 representing a fully captured area.
    # If the device supports neutralization or decay, the value will drop back towards 0.0 as it returns to neutral.
    # If the device is disabled, the capture progress is set to 0.0.
    var<private> CaptureProgress<public>:float = external {}

    # Activates the objective pulse for this device.
    ActivateObjectivePulse<public>():void = external {}

    # Deactivates the objective pulse for this device.
    DeactivateObjectivePulse<public>():void = external {}

    # Sets the *Capture Height* (in meters) of the capture area.
    SetHeight<public>(Height:float):void = external {}

    # Returns the *Capture Height* (in meters) of the capture area.
    GetHeight<public>()<reads>:float = external {}

    # Sets the *Capture Radius* (in meters) of the capture area.
    SetRadius<public>(Radius:float):void = external {}

    # Returns the *Capture Radius* (in meters) of the capture area.
    GetRadius<public>()<reads>:float = external {}

    # Returns an array of agents that are currently occupying the Capture Area.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}

    # Is true when `Agent` is in the Capture Area.
    IsInArea<public>(Agent:agent)<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AgentEntersEvent` | `AgentEntersEvent<public>:listenable(agent) = external {}` | `agent` がこの device のエリアに入ったときに通知する。エリアに入った `agent` を渡す。 |
| `AgentExitsEvent` | `AgentExitsEvent<public>:listenable(agent) = external {}` | `agent` がこの device のエリアから出たときに通知する。エリアから出た `agent` を渡す。 |
| `FirstAgentEntersEvent` | `FirstAgentEntersEvent<public>:listenable(agent) = external {}` | 最初の `agent` がこの device のエリアに入ったときに通知する。エリアに入った `agent` を渡す。 |
| `LastAgentExitsEvent` | `LastAgentExitsEvent<public>:listenable(agent) = external {}` | 最後の `agent` がこの device のエリアから出たときに通知する。エリアから出た `agent` を渡す。 |
| `AreaIsContestedEvent` | `AreaIsContestedEvent<public>:listenable(agent) = external {}` | この device が争奪状態になったときに通知する。争っている `agent` を渡す。 |
| `AreaIsScoredEvent` | `AreaIsScoredEvent<public>:listenable(agent) = external {}` | この device でスコアが入ったときに通知する。スコアを入れた `agent` を渡す。 |
| `ControlChangeStartsEvent` | `ControlChangeStartsEvent<public>:listenable(agent) = external {}` | この device の支配の切り替わりが始まったときに通知する。切り替えを引き起こしている `agent` を渡す。 |
| `ControlChangeEvent` | `ControlChangeEvent<public>:listenable(agent) = external {}` | この device の支配が切り替わったときに通知する。切り替えを引き起こした `agent` を渡す。 |
| `NeutralizeEvent` | `NeutralizeEvent<public>:listenable(?agent) = external {}` | この device が中立状態になったときに通知する。エリアを中立化した `agent`（中立化した時点でエリア内にいるプレイヤーのうち、最も長くエリアにいる者を優先）がいれば渡す。 |
| `ItemIsConsumedEvent` | `ItemIsConsumedEvent<public>:listenable(agent) = external {}` | この device がアイテムを消費したときに通知する。アイテムをこの device に提供した `agent` を渡す。 |
| `ItemIsDeliveredEvent` | `ItemIsDeliveredEvent<public>:listenable(agent) = external {}` | アイテムがこの device に届けられたときに通知する。アイテムを届けた `agent` を渡す。 |
| `CaptureProgress` | `var<private> CaptureProgress<public>:float = external {}` | capture area の現在の占領の進み具合。チームがエリアを占領していくと値は 0.0 から 1.0 へ増え、1.0 は完全に占領されたエリアを表す。device が中立化や減衰に対応している場合、中立に戻るにつれて値は 0.0 に向かって下がる。device が無効な場合、占領の進み具合は 0.0 になる。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | デバイスを有効にする。 |
| [Disable](Disable.md) | デバイスを無効にする。 |
| [ToggleEnabled](ToggleEnabled.md) | 有効と無効を入れ替える。 |
| [AllowCapture](AllowCapture.md) | 占領できるようにする。 |
| [DisallowCapture](DisallowCapture.md) | 占領できないようにする。 |
| [ToggleCaptureAllowed](ToggleCaptureAllowed.md) | 占領できる・できないを入れ替える。 |
| [Reset](Reset.md) | 全チームの占領を解く。 |
| [GiveControl](GiveControl.md) | agent のチームにエリアを占領させる（ControlChangeEvent）。 |
| [Neutralize](Neutralize.md) | どのチームの占領でもない状態に戻す（NeutralizeEvent）。 |
| `ActivateObjectivePulse` | 目標を示す光の波（パルス）を出す。 |
| `DeactivateObjectivePulse` | 目標を示すパルスを止める。 |
| [SetHeight](SetHeight.md) | 占領エリアの高さ（m）を設定する。 |
| [GetHeight](GetHeight.md) | 占領エリアの高さ（m）を返す。 |
| [SetRadius](SetRadius.md) | 占領エリアの半径（m）を設定する。 |
| [GetRadius](GetRadius.md) | 占領エリアの半径（m）を返す。 |
| [GetAgentsInVolume](GetAgentsInVolume.md) | エリアの中にいる agent の一覧を返す。 |
| [IsInArea](IsInArea.md) | agent がエリアの中にいれば成功する。 |

## 実機での挙動
- v44.00: `置いたままの半径・高さ・中の agent 数` → `radius=0.250000 height=0.250000 agentsInVolume=0`
<!-- CHK:BEGIN -->
