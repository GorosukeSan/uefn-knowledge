# perception_trigger_device

> 要約: `agent` とデバイスの間の視線に基づいて出力イベントを発火する、特殊な `trigger_base_device`。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Specialized `trigger_base_device` that will fire output events based on line of sight between `agent`s and the device.
perception_trigger_device<public> := class<concrete><final>(trigger_base_device):
    # Signaled when an `agent` has direct line of sight to this device.
    # Sends the `agent` that has seen this device.
    AgentLooksAtDeviceEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` has lost direct line of sight to this device.
    # Sends the `agent` that has lost sight of this device.
    AgentLooksAwayFromDeviceEvent<public>:listenable(agent) = external {}

    # Signaled when this device has direct line of sight to an `agent`.
    # Sends the `agent` seen by this device.
    DeviceSeesAgentEvent<public>:listenable(agent) = external {}

    # Signaled when this device loses direct line of sight to an `agent`.
    # Sends the `agent` this device has lost sight of.
    DeviceLosesSightOfAgentEvent<public>:listenable(agent) = external {}

    # Returns an array of agents that are currently of the class defined by this device.
    GetPerceivedAgents<public>()<reads>:[]agent = external {}

    # Succeeds when `Agent` is registered to this checkpoint.
    IsPerceived<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently of the class defined by this device.
    GetLookingAtDeviceAgents<public>()<reads>:[]agent = external {}

    # Succeeds when `Agent` is registered to this checkpoint.
    IsLookingAtDevice<public>(Agent:agent)<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AgentLooksAtDeviceEvent` | `AgentLooksAtDeviceEvent<public>:listenable(agent) = external {}` | `agent`がこのdeviceを直接視認したときに通知する。このdeviceを見た`agent`を送る。 |
| `AgentLooksAwayFromDeviceEvent` | `AgentLooksAwayFromDeviceEvent<public>:listenable(agent) = external {}` | `agent`がこのdeviceを直接視認できなくなったときに通知する。このdeviceを見失った`agent`を送る。 |
| `DeviceSeesAgentEvent` | `DeviceSeesAgentEvent<public>:listenable(agent) = external {}` | このdeviceが`agent`を直接視認したときに通知する。このdeviceが見た`agent`を送る。 |
| `DeviceLosesSightOfAgentEvent` | `DeviceLosesSightOfAgentEvent<public>:listenable(agent) = external {}` | このdeviceが`agent`を直接視認できなくなったときに通知する。このdeviceが見失った`agent`を送る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `GetPerceivedAgents` | このデバイスが知覚している`agent`を配列で返す。 |
| `IsPerceived` | `Agent`がこのデバイスに知覚されていれば成功する（`<decides>`）。 |
| `GetLookingAtDeviceAgents` | このデバイスを見ている`agent`を配列で返す。 |
| `IsLookingAtDevice` | `Agent`がこのデバイスを見ていれば成功する（`<decides>`）。 |
