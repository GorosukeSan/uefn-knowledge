# trick_tile_device

> 要約: 触れると、付いている床や壁のタイルが消える罠です。消えたタイルは`Reset`で戻せます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
落とし穴や、合図で崩れる橋に使います。建築のタイルに付けて使うデバイスなので、置いたpropを消したり動かしたりするなら[creative_prop](../creative_prop/README.md)の方が向いています。

## 使い方
次の例は、踏むと落ちて、5秒後に元へ戻る床です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

returning_floor_device := class(creative_device):

    @editable
    Tile:trick_tile_device = trick_tile_device{}

    @editable
    ReturnSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        loop:
            # タイルが消えてから数え始める
            Tile.ActivatedEvent.Await()
            Sleep(ReturnSeconds)
            Tile.Reset()
```

待つイベントは2つあります。`TriggeredEvent`は作動した瞬間、`ActivatedEvent`はタイルが実際に消えたときです。この2つの間には、「起動遅延」（*Activation Delay*）で決めた時間が空きます。デフォルトは2秒なので、踏んだ瞬間に落としたい場合は「なし」にします。ひび割れの音は前者、戻すまでの時間は後者から数えると、見た目とそろいます。

### 触っても落ちない床にして、コードだけで崩す
`DisableAgentContactTrigger`を呼ぶと、触れても作動しなくなります。その後で`Trigger()`を呼べば、好きなタイミングで崩せます。次の例は、合図が来るまでは普通に渡れて、合図の後は手前から順に落ちていく橋です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

collapsing_bridge_device := class(creative_device):

    @editable
    AlarmTrigger:trigger_device = trigger_device{}

    # 崩したい順に並べる
    @editable
    Tiles:[]trick_tile_device = array{}

    @editable
    StepSeconds:float = 0.3

    OnBegin<override>()<suspends>:void =
        for (Tile : Tiles):
            Tile.DisableAgentContactTrigger()
        AlarmTrigger.TriggeredEvent.Await()
        for (Tile : Tiles):
            Tile.Trigger()
            Sleep(StepSeconds)
```

## 動きと注意点
- 無効の間は、触れても、ほかから信号が来ても反応しません。
- `TeleportTo`と`MoveTo`で動くのは罠の側だけです。消える対象のタイルは変わりません。

## 宣言
```verse
# A trap device that destroys the tile it's placed on when activated.
trick_tile_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the tile this device is attached to is removed. This may occur later than `TriggeredEvent` if *Activation Delay* is set on the device.
    # Sends the `agent` that activated this device.
    ActivatedEvent<public>:listenable(agent) = external {}

    # Signaled when this device is triggered.
    # Sends the `agent` that triggered this device.
    TriggeredEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device. While disabled this device will not react to incoming events.
    Disable<public>():void = external {}

    # Flips the device between `Enabled` and `Disable`.
    ToggleEnabled<public>():void = external {}

    # Restores the tile removed when this device was triggered.
    (/Fortnite.com/Devices/trick_tile_device:)Reset<public>():void = external {}

    # Enables this device to trigger when an `agent` makes contact with the device.
    EnableAgentContactTrigger<public>():void = external {}

    # Disables this device from triggering when an `agent` makes contact with the device.
    DisableAgentContactTrigger<public>():void = external {}

    # Flips the device between `EnableAgentContactTrigger` and `DisableAgentContactTrigger.
    ToggleAgentContactTrigger<public>():void = external {}

    # Triggers the device, removing the associated tile.
    Trigger<public>():void = external {}

    # Teleports the `trick_tile_device` to the specified `Position` and `Rotation`.
    # Only the trigger will teleport, the target buildings will not change.
    TeleportTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

    # Teleports the `trick_tile_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    # Only the trigger will teleport, the target buildings will not change.
    TeleportTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}

    # Moves the `trick_tile_device` to the specified `Position` and `Rotation` over the specified time, in seconds.
    # Only the trigger will move, the target buildings will not change.
    MoveTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

    # Moves the `trick_tile_device` to the specified `Transform` over the specified time, in seconds.
    # Only the trigger will move, the target buildings will not change.
    MoveTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ActivatedEvent` | `listenable(agent)` | タイルが消えたときに届く。作動させた人を渡す。 |
| `TriggeredEvent` | `listenable(agent)` | 作動したときに届く。作動させた人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | 無効にする。触れても信号が来ても反応しない。 |
| `ToggleEnabled` | 有効と無効を切り替える。 |
| `Reset` | 消えたタイルを元に戻す。 |
| `EnableAgentContactTrigger` | 触れると作動するようにする。 |
| `DisableAgentContactTrigger` | 触れても作動しないようにする。 |
| `ToggleAgentContactTrigger` | 触れて作動するかどうかを切り替える。 |
| `Trigger` | 作動させてタイルを消す。 |
| `TeleportTo` | 罠の側だけをすぐに移す。対象のタイルは変わらない。 |
| `MoveTo` | 罠の側だけを時間をかけて動かす。対象のタイルは変わらない。 |
