# hiding_prop_device

> 要約: プレイヤーが中に隠れられる置物です。隠れたまま、別の置物へ移動することもできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
かくれんぼや、敵をやり過ごすステルスゲームに使います。隠れる仕掛けは2つあり、決まった場所に入るならこのデバイス、プレイヤー自身が物に化けるなら[prop_o_matic_manager_device](../prop_o_matic_manager_device/README.md)です。

## 使い方
次の例は、45秒ごとに見回りが来るかくれんぼです。見回りの時間になると、隠れている人がすべて追い出され、5秒の間は同じ場所に入れません。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

patrol_check_device := class(creative_device):

    @editable
    HidingProps:[]hiding_prop_device = array{}

    @editable
    PatrolMessage:hud_message_device = hud_message_device{}

    @editable
    PatrolSeconds:float = 45.0

    OnBegin<override>()<suspends>:void =
        for (HidingProp : HidingProps):
            set HidingProp.MaxHideTime = false
            set HidingProp.BlockHideTime = 5.0
        loop:
            Sleep(PatrolSeconds)
            PatrolMessage.Show()
            for (HidingProp : HidingProps):
                HidingProp.EjectAllHiddenPlayers()
```

設定の値は、Verseのフィールドとしても書き換えられます。`MaxHideTime`の`false`は「時間の制限なし」です。ここでは追い出す時を見回りにまとめたいので、制限を切っています。

### 開始の合図でまとめて隠す
`HideNearbyPlayers(5.0)`は、置物から5メートル以内の人を中に入れ、隠れた人の一覧を返します。入れるのは`MaxNumberOfOccupants`の人数までで、デフォルトは1人です。何人も入れるなら、先に増やしておきます。あふれた人がいるかは、返ってきた数で分かります。

### 隠れたまま移動させる
複数の置物を通路のようにつなげられます。`HiddenTravelGroup`に自分のグループ番号、`HiddenTravelTargetGroup`に行き先のグループ番号を入れ、`EnableHiddenTravel`を`true`にします。互いに行き来させる場合は、どの置物でも、この2つに同じ番号を入れます。

着いたことは`PlayerHiddenTravelEvent`で分かります。渡されるのは、移動した人と置物の組です。

## 動きと注意点
- 中に人がいると、置物が揺れて音が鳴り、周りに気付かれます。`ShouldWobbleWhileHiding`を`false`にすると静かになります。反映されるのは、次に誰かが隠れたときからです。
- `MaxNumberOfOccupants`を減らしても、今隠れている人は追い出されません。一方、`MaxHideTime`を短くすると、すでに時間を超えている人はその場で追い出されます。
- `EjectHiddenPlayer[Player]`は、その人を追い出せなければ失敗します。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `BeginPlayerHideEvent` | `listenable(player)` | 隠れたプレイヤーを渡す。 |
| `EndPlayerHideEvent` | `listenable(player)` | 隠れるのをやめたプレイヤーを渡す。 |
| `PlayerHiddenTravelEvent` | `listenable(tuple(player, hiding_prop_device))` | 隠れたままの移動が終わったときに、人と置物を渡す。 |
| `MaxNumberOfOccupants` | `int` | 同時に隠れられる人数。減らしても、今いる人は追い出されない。 |
| `ShouldWobbleWhileHiding` | `logic` | 隠れている人がいることを、揺れと音で周りに知らせるか。 |
| `MaxHideTime` | `?float` | 隠れていられる秒数。`false`なら制限なし。 |
| `BlockHideTime` | `float` | 人が出た後、別の人が隠れられるまでの秒数。 |
| `HiddenTravelGroup` | `?int` | この置物のグループ番号。`false`だと、ほかの置物から移動して来られない。 |
| `HiddenTravelTargetGroup` | `?int` | 行き先のグループ番号。`false`だと、ここから移動できない。 |
| `AttemptNoRepeatDestinations` | `logic` | ほかに行き先があるとき、直前の置物へ続けて送らないようにするか。 |
| `EnableHiddenTravel` | `logic` | 隠れたままの移動を使うか。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。隠れられるようになる。 |
| `Disable` | 無効にする。隠れられなくなる。 |
| `IsEnabled` | 有効なら成功する。 |
| `EjectHiddenPlayer` | 渡したプレイヤーを追い出す。追い出せなければ失敗する。 |
| `EjectAllHiddenPlayers` | 隠れている人をすべて追い出し、その一覧を返す。 |
| `HideNearbyPlayers` | 渡した距離（メートル）以内の人を隠し、その一覧を返す。 |
