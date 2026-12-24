# map_controller_device
> 要約: その場所に入った人の地図を、狭い範囲の拡大図などに切り替えるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
ダンジョンに入ったら、その階だけの地図にするといった使い方です。範囲や見た目はデバイスのオプションで決めておき、Verseからは「誰に、いつ」だけを操作します。地図の絵を差し替えたり、人ごとに違う物を見せたりするなら[map_layer](../map_layer/README.md)を使います。

## 使い方
ボタンを押すたびに、その人の地図を拡大図と元の地図で切り替えます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

map_switch_device := class(creative_device):
    @editable
    SwitchButton:button_device = button_device{}

    @editable
    CloseUpMap:map_controller_device = map_controller_device{}

    # 拡大図を見ている人
    var Viewers:[]agent = array{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            SwitchButton.InteractedWithEvent.Subscribe(OnPressed)
            GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        if (Viewers.Find[Agent]):
            set Viewers = Viewers.RemoveAllElements(Agent)
            CloseUpMap.Deactivate(Agent)
        else:
            set Viewers += array{Agent}
            CloseUpMap.Activate(Agent)

    # 抜けた人の記録を消す
    OnPlayerRemoved(Player:player):void =
        set Viewers = Viewers.RemoveAllElements(Player)
```

ボタンだけで切り替えるので、詳細パネルの*Activate Automatically*（自動で起動）と*Activate on Trigger*（範囲に入ると起動）は、どちらもオフにします。オンだと、ボタンを押す前から拡大図になる人がいて、`Viewers`の記録とずれます。

`Activate`と`Deactivate`は、`Agent`を渡すとその人だけ、渡さないと全員が対象です。

## 動きと注意点
### いくつも重なったとき
同じ人に複数のデバイスが効いていると、オプションの*Map Priority*が一番高い物が見えます。`Deactivate`すると次に高い物へ、無ければ元の地図へ戻ります。Verseの`map_layer`と一緒に使う場合、デバイスは優先度0の地図と同じ扱いでした（v44.00）。

### DisableとDeactivateの違い
`Deactivate`は、その人の表示をやめるだけです。`Disable`はデバイスそのものを止めるので、全員の表示が消えます。*Activate on Trigger*を使っていても、範囲に入ったときに起動しなくなります。

### 範囲の大きさ
`SetCaptureBoxSize`の単位は**メートル**で、25〜2500に収められます。cmのつもりで5000を渡すと、2500mになります（v44.00）。写す範囲と、入ったら起動する範囲の両方が変わります。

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
| 関数 | 説明 |
| --- | --- |
| `Activate` | この地図を使わせる。 |
| `Deactivate` | この地図をやめて、次の優先度の物へ戻す。 |
| `Enable` | デバイスを使えるようにする。 |
| `Disable` | デバイスを止める。全員の表示も消える。 |
| `SetCaptureBoxSize` | 範囲の一辺をメートルで決める。 |
| `GetCaptureBoxSize` | 範囲の一辺をメートルで返す。 |

## 関連
- [マップのVerse API](../../../uefn/03_UI_Presentation/MapVerseApi.md)
