# map_controller_device

> 要約: マップとミニマップの挙動を制御するデバイス。`agent` ごとの有効化は自動でも行える。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to control the behavior of the map & minimap.
# Activation for a given `agent` can occur automatically via the device's *Activate Automatically* user option, by the `agent` entering and exiting the device's volume if using the *Activate on Trigger* user option, or via events from other devices or verse.
# When more than one map controller is activated for a given `agent`, the one with the highest *Map Priority* user option applies.
map_controller_device<public> := class<concrete><final>(creative_device_base):
    # Adds the map controller to the provided `Agent`'s map controller stack.
    # If multiple map controllers are active for an `agent`, the one with the highest *Map Priority* is used.
    Activate<public>(Agent:agent):void = external {}

    # Adds the map controller to all `agent`s in the experience.
    # If multiple map controllers are active for an `agent`, the one with the highest *Map Priority* is used.
    Activate<public>():void = external {}

    # Removes the map controller from the provided `Agent`'s map controller stack.
    # The next highest priority active map controller will be used, or if none exists, the default behavior will be restored.
    Deactivate<public>(Agent:agent):void = external {}

    # Removes the map controller from all `agent`s in the experience.
    # The next highest priority active map controller will be used, or if none exists, the default behavior will be restored.
    Deactivate<public>():void = external {}

    # Enables the device.
    # Enabling the device will allow it to be activated, both by incoming events, and by trigger if using *Activate on Trigger*.
    Enable<public>():void = external {}

    # Disables the device.
    # Disabling the device will deactivate it for all `agents` in the experience, turn off the trigger functionality, and prevent it from responding to events.
    Disable<public>():void = external {}

    # Sets the *Capture Box Size* (in meters).
    # *Capture Box Size* refers to the length and width of the area used for both the map capture image as well as the activation trigger.
    # Value is clamped between `25.0` and `2500.0` meters.
    SetCaptureBoxSize<public>(Size:float):void = external {}

    # Returns the *Capture Box Size* (in meters).
    GetCaptureBoxSize<public>()<transacts>:float = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Activate](Activate.md) | Adds the map controller to the provided `Agent`'s map controller stack. If multiple map controllers are active for an `a |
| [Deactivate](Deactivate.md) | Removes the map controller from the provided `Agent`'s map controller stack. The next highest priority active map contro |
| [Enable](Enable.md) | Enables the device. Enabling the device will allow it to be activated, both by incoming events, and by trigger if using |
| [Disable](Disable.md) | Disables the device. Disabling the device will deactivate it for all `agents` in the experience, turn off the trigger fu |
| [SetCaptureBoxSize](SetCaptureBoxSize.md) | Sets the *Capture Box Size* (in meters). *Capture Box Size* refers to the length and width of the area used for both the |
| [GetCaptureBoxSize](GetCaptureBoxSize.md) | Returns the *Capture Box Size* (in meters). |

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `優先 1 の層（P が見る）と map_controller_device.Activate(P) の順番ごとの IsActiveFor、優先 -1 の層` → `before=1 afterControllerActivate=1 prio-1=1 prio100=1 afterDeactivate=1`
- 片側だけ確認（v44.00 実機）: `優先 1 の層と map_controller_device.Activate(P)。0.5 秒ずつ待って IsActiveFor: 層だけ → 装置を Activate → 層を -1 → 0 → 100 → 装置を Deactivate → 層を入れ直さずに優先 0` → `layer1 en=1 act=1 | +controller en=1 act=1 | prio-1 en=1 act=0 | prio0 en=1 act=1 | prio100 en=1 act=1 | prio-1,deactivated en=1 act=1`
- 確認済み（v44.00 実機、IsActiveFor と画面）: map_layer との優先順位: Activate した装置は優先度 0 の層と同じ扱い。優先度 1 の層には負け、-1 の層には勝つ。
