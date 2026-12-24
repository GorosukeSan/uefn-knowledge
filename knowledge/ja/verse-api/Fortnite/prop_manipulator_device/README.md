# prop_manipulator_device

> 要約: 指定したエリア内の1つ以上のプロップのプロパティ（可視性や破壊可否など）を操作するデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to manipulate the properties of one or more props in a specified area (e.g. Visibility/Destructibility).
prop_manipulator_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when props affected by this device are damaged.
    # Sends the `agent` that damaged the prop.
    DamagedEvent<public>:listenable(agent) = external {}

    # Signaled when props affected by this device are destroyed.
    # Sends the `agent` that destroyed the prop.
    DestroyedEvent<public>:listenable(agent) = external {}

    # Signaled when prop resource nodes affected by this device are harvested.
    # Sends the `agent` that harvested resources from the prop.
    HarvestingEvent<public>:listenable(agent) = external {}

    # Signaled when prop resource nodes affected by this device are completely depleted of energy.
    # Sends the `agent` that depleted the prop's energy.
    ResourceDepletionEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Shows all props affected by this device.
    ShowProps<public>():void = external {}

    # Hides all props affected by this device.
    HideProps<public>():void = external {}

    # Empties the resources of all props affected by this device.
    ExhaustResources<public>():void = external {}

    # Restocks the resources of all props affected by this device.
    RestockResources<public>():void = external {}

    # Restores health of all props affected by this device.
    RestoreHealth<public>():void = external {}

    # Sets the *Override Resource* option to *Yes*.
    SetResourceOverridesActive<public>():void = external {}

    # Sets the *Override Resource* option to *No*.
    DisableResourceNodeOverrides<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DamagedEvent` | `DamagedEvent<public>:listenable(agent) = external {}` | この device の影響下にある prop がダメージを受けたときに通知する。prop にダメージを与えた `agent` を送る。 |
| `DestroyedEvent` | `DestroyedEvent<public>:listenable(agent) = external {}` | この device の影響下にある prop が破壊されたときに通知する。prop を破壊した `agent` を送る。 |
| `HarvestingEvent` | `HarvestingEvent<public>:listenable(agent) = external {}` | この device の影響下にある prop の資源ノードが採取されたときに通知する。prop から資源を採取した `agent` を送る。 |
| `ResourceDepletionEvent` | `ResourceDepletionEvent<public>:listenable(agent) = external {}` | この device の影響下にある prop の資源ノードのエネルギーが使い切られたときに通知する。prop のエネルギーを使い切った `agent` を送る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | このデバイスを有効にする。 |
| [Disable](Disable.md) | このデバイスを無効にする。 |
| [ShowProps](ShowProps.md) | このデバイスの影響を受けるすべてのプロップを表示する。 |
| [HideProps](HideProps.md) | このデバイスの影響を受けるすべてのプロップを非表示にする。 |
| [ExhaustResources](ExhaustResources.md) | このデバイスの影響を受けるすべてのプロップのリソースを空にする。 |
| [RestockResources](RestockResources.md) | このデバイスの影響を受けるすべてのプロップのリソースを補充する。 |
| [RestoreHealth](RestoreHealth.md) | このデバイスの影響を受けるすべてのプロップの体力を回復する。 |
| `SetResourceOverridesActive` | *Override Resource* オプションを *Yes* にする。 |
| `DisableResourceNodeOverrides` | *Override Resource* オプションを *No* にする。 |
