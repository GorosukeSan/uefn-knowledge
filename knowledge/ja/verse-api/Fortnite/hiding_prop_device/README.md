# hiding_prop_device

> 要約: プレイヤーに隠れ場所を与えたり、Hidden Travel の開始用の特別な手段にしたりできるデバイス。`enableable` を実装する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# The hiding prop device can be used to give players a place to hide, or to allow players a special way to commence a Hidden Travel to another Hiding prop.
hiding_prop_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enable this device.
    #  When this device is enabled, it can be interacted with.
    Enable<override>():void = external {}

    # Disable this device.
    #  When this device is disabled, it cannot be interacted with.
    Disable<override>():void = external {}

    # Succeeds if the object is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Eject a specific player from this hiding prop.
    EjectHiddenPlayer<public>(Player:player)<transacts><decides>:void = external {}

    # Eject all players hiding in this hiding prop.
    #  Returns an array of all players that were ejected.
    EjectAllHiddenPlayers<public>():[]player = external {}

    # Hides all players within the provided meters of a hiding prop.
    #  Returns an array of all players that were hidden.
    #  This event will not allow more players than is specified in 'MaxNumberOfOccupants' to be hidden in this device.
    HideNearbyPlayers<public>(DistanceInMeters:float):[]player = external {}

    # Signaled when a player hides in this Hiding prop.
    BeginPlayerHideEvent<public>:listenable(player) = external {}

    # Signaled when a player stops hiding in this hiding prop.
    EndPlayerHideEvent<public>:listenable(player) = external {}

    # Signaled when a hidden travel completes to another hiding prop.
    PlayerHiddenTravelEvent<public>:listenable(tuple(player, hiding_prop_device)) = external {}

    # This value maps to the 'Max Number Of Occupants' user option.
    #  Determines how many players can hide in this prop at one time.
    #  Modifying this value will not eject any players who are currently hiding, but will otherwise take effect immediately.
    var MaxNumberOfOccupants<public>:int = external {}

    # This value maps to the 'Should Wobble While Hiding' user option.
    #  Modifying this value will take effect the next time a player hides inside of this device.
    #  By default, the prop alerts other players with sound and animation that a player is hiding in the prop. Set this to Off to disable these effects.
    var ShouldWobbleWhileHiding<public>:logic = external {}

    # This value maps to the 'Max Hiding Time' user option.
    #  Sets a maximum amount of time a player can hide in the prop before being ejected.
    #  Setting this value to False will disable any limit to how long a player can hide.
    #  Modifying this value will instantly take effect, if any players hiding are now exceeding the Max Hiding time, they will be immediately ejected.
    var MaxHideTime<public>:?float = external {}

    # This value maps to the 'Block Hide Time' user option.
    #  When a player leaves the prop, this determines the amount of time another player must wait before they can hide in the prop.
    #  Modifying this value will not affect any player who is currently blocked from hiding, but will affect all players who eject from the hiding prop after it has been modified.
    var BlockHideTime<public>:float = external {}

    # This value maps to the 'Hidden Travel Group' user option.
    #  To make use of the hidden travel feature, you must assign this hiding prop to a Hidden Travel Group.
    #  Modifying this value will take effect the next time a player attempts a hidden travel.
    #  Leaving this value unset will make it so other hiding_prop_device are ineligible to travel to this one.
    var HiddenTravelGroup<public>:?int = external {}

    # This value maps to the 'Hidden Travel Target Group' user option.
    #  Determines which group of hiding props can be targeted as a hidden travel destination.
    #  You can set this to the same value as the Hidden Travel Group option, or if you have multiple groups of hiding props you can target a different group.
    #  Modifying this value will take effect the next time a player attempts a hidden travel.
    #  Leaving this value unset means that this hiding_prop_device will not be able to cause a Hidden Travel when players hide inside of it.
    var HiddenTravelTargetGroup<public>:?int = external {}

    # This value maps to the 'Attempt No Repeat Destinations' user option.
    #  If this is set to On, the prop will avoid sending a player to the previous hiding prop twice in a row, unless there is no other hiding prop available.
    #  Modifying this value will take effect the next time a player attempts a hidden travel.
    #  Leaving this value unset means that this hiding_prop_device will not be able to initiate hidden travel.
    var AttemptNoRepeatDestinations<public>:logic = external {}

    # This value controls whether or not Hidden Travel is enabled or disabled
    #  Modifying this value will take effect the next time a player attempts a hidden travel.
    var EnableHiddenTravel<public>:logic = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `BeginPlayerHideEvent` | `BeginPlayerHideEvent<public>:listenable(player) = external {}` | プレイヤーがこのHiding propに隠れたときに通知する。 |
| `EndPlayerHideEvent` | `EndPlayerHideEvent<public>:listenable(player) = external {}` | プレイヤーがこのhiding propに隠れるのをやめたときに通知する。 |
| `PlayerHiddenTravelEvent` | `PlayerHiddenTravelEvent<public>:listenable(tuple(player, hiding_prop_device)) = external {}` | 別のhiding propへの隠れ移動（hidden travel）が完了したときに通知する。 |
| `MaxNumberOfOccupants` | `var MaxNumberOfOccupants<public>:int = external {}` | この値はユーザーオプション'Max Number Of Occupants'に対応する。このpropに同時に何人のプレイヤーが隠れられるかを決める。値を変えても、隠れているプレイヤーは追い出されないが、それ以外はすぐに反映される。 |
| `ShouldWobbleWhileHiding` | `var ShouldWobbleWhileHiding<public>:logic = external {}` | この値はユーザーオプション'Should Wobble While Hiding'に対応する。値の変更は、次にプレイヤーがこのdeviceに隠れたときに反映される。標準では、propの音とアニメーションで、誰かが隠れていることが他のプレイヤーに知らされる。これらの演出を無効にするにはOffにする。 |
| `MaxHideTime` | `var MaxHideTime<public>:?float = external {}` | この値はユーザーオプション'Max Hiding Time'に対応する。プレイヤーが追い出されるまでpropに隠れていられる最大時間を設定する。Falseにすると、隠れられる時間の制限が無くなる。値の変更はすぐに反映され、隠れているプレイヤーが最大時間を超えている場合は、直ちに追い出される。 |
| `BlockHideTime` | `var BlockHideTime<public>:float = external {}` | この値はユーザーオプション'Block Hide Time'に対応する。プレイヤーがpropから出たあと、別のプレイヤーがそのpropに隠れられるまで待つ時間を決める。値を変えても、今隠れられずに待たされているプレイヤーには影響しないが、変更後にhiding propから出るプレイヤーがいる場合にはすべて反映される。 |
| `HiddenTravelGroup` | `var HiddenTravelGroup<public>:?int = external {}` | この値はユーザーオプション'Hidden Travel Group'に対応する。隠れ移動の機能を使うには、このhiding propをHidden Travel Groupに割り当てる必要がある。値の変更は、次にプレイヤーが隠れ移動を試みたときに反映される。未設定のままだと、他のhiding_prop_deviceはこのdeviceへ移動できない。 |
| `HiddenTravelTargetGroup` | `var HiddenTravelTargetGroup<public>:?int = external {}` | この値はユーザーオプション'Hidden Travel Target Group'に対応する。どのグループのhiding propを隠れ移動の行き先にできるかを決める。Hidden Travel Groupオプションと同じ値にしてもよいし、hiding propのグループが複数ある場合は別のグループを指定することもできる。値の変更は、次にプレイヤーが隠れ移動を試みたときに反映される。未設定のままだと、このhiding_prop_deviceに隠れたプレイヤーは隠れ移動を起こせない。 |
| `AttemptNoRepeatDestinations` | `var AttemptNoRepeatDestinations<public>:logic = external {}` | この値はユーザーオプション'Attempt No Repeat Destinations'に対応する。Onにすると、他に使えるhiding propがある限り、直前のhiding propへ2回続けてプレイヤーを送らないようにする。値の変更は、次にプレイヤーが隠れ移動を試みたときに反映される。未設定のままだと、このhiding_prop_deviceは隠れ移動を始められない。 |
| `EnableHiddenTravel` | `var EnableHiddenTravel<public>:logic = external {}` | 隠れ移動（Hidden Travel）を有効にするか無効にするかを制御する。値の変更は、次にプレイヤーが隠れ移動を試みたときに反映される。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。有効の間は操作できる。 |
| `Disable` | このデバイスを無効にする。無効の間は操作できない。 |
| `IsEnabled` | デバイスが有効なら成功し、無効なら失敗する（`<decides>`）。 |
| `EjectHiddenPlayer` | 指定した`Player`をこの隠れ場所から追い出す。失敗することがある（`<decides>`）。 |
| `EjectAllHiddenPlayers` | この隠れ場所に隠れているすべてのプレイヤーを追い出し、追い出した`[]player`を返す。 |
| [HideNearbyPlayers](HideNearbyPlayers.md) | 隠れ場所から`DistanceInMeters`メートル以内にいるプレイヤーを隠し、隠れた`[]player`を返す。 |
