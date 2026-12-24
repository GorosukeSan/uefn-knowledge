# disguise_device

> 要約: プレイヤーの見た目を、決めた姿に変えるデバイスです。変装がばれた（壊れた）ことも、誰がばらしたかと一緒に知らせてくれます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
潜入ゲームで警備員に化ける、隠れんぼで全員を同じ見た目にする、といった場面に使います。変わるのは見た目だけです。体力や装備まで変えたいなら、ヒーローデバイスのような別の仕組みと組み合わせます（[従来デバイスのメモ](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)の5）。

どの姿にするか、何をしたら変装が壊れるかは、詳細パネルで決めます。デフォルトでは、ダメージを受けたとき（「ダメージ時に変装を強制解除」、*Disguise Breaks on Damage*）と、敵にダメージを与えたとき（「攻撃時に変装を強制解除」、*Disguise Breaks on Attack*）に壊れます。

## 使い方
ロッカーで変装し、撃たれるなどして変装が壊れたら警報が鳴る例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

infiltration_device := class(creative_device):

    @editable
    Locker:button_device = button_device{}

    @editable
    GuardUniform:disguise_device = disguise_device{}

    @editable
    AlarmTrigger:trigger_device = trigger_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            Locker.InteractedWithEvent.Subscribe(OnLockerUsed)
            GuardUniform.BreakDisguiseEvent.Subscribe(OnDisguiseBroken)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnLockerUsed(Agent:agent):void =
        if (Player := player[Agent]):
            GuardUniform.ApplyDisguise(Player)

    # MaybeBreaker はばらした人。いなければ空
    OnDisguiseBroken(Player:player, MaybeBreaker:?agent):void =
        AlarmTrigger.Trigger(Player)
```

`ApplyDisguise`が受け取るのは`player`なので、イベントで届いた`agent`は`player[Agent]`で変換します。デバイスのフィルターに合わない人や、「既存の変装を置き換える」（*Replace Existing Disguise*、digestでは*Stomp Existing Disguise*）をオフにしたときの、別の変装をしている人には効きません。着けられたことは`ApplyDisguiseEvent`か`IsDisguiseApplied`で分かります。

### 「壊れた」と「脱いだ」は別のイベント
攻撃などで壊れたときは`BreakDisguiseEvent`、`RemoveDisguise`で外したときや別の変装に替わったときは`RemoveDisguiseEvent`です。両方が同時に届くことはありません。「変装していない状態」に戻す処理は、2つともに付けます。

### ほかの変装もまとめて扱う
`Any`の付く関数とイベントは、別の変装デバイスや変装キットで着けた物も対象にします。検問所のように「何でもいいから変装していれば通す」なら`IsAnyDisguiseApplied`、「このデバイスの制服だけ」なら`IsDisguiseApplied`を使います。

このデバイスで着けたり外したりしたときは、`ApplyDisguiseEvent`と`ApplyAnyDisguiseEvent`、`RemoveDisguiseEvent`と`RemoveAnyDisguiseEvent`のように、両方のイベントが届きます（v44.00）。同じ処理を両方に付けると、2回動きます。

## 動きと注意点
- 無効にしても、着けている変装はそのままです。全員を元の姿に戻すなら、人ごとに`RemoveDisguise`を呼びます。
- 無効の間の`ApplyDisguise`は効きません（v44.00）。
- 復活するたびに着け直したいなら、`ShouldApplyDisguiseOnPlayerSpawn`を`true`にします。

## 宣言
```verse
# Used to apply a cosmetic disguise to the player.
# The disguise to apply is defined on the device, as are the conditions for when the disguise breaks.
disguise_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Applies the disguise to the provided `player`.
    # If the provided `player` does not pass the device's filter settings, or if another disguise is already present and the device's *Stomp Existing Disguise* option is set to false, the disguise will not be applied.
    ApplyDisguise<public>(Player:player):void = external {}

    # Removes the disguise applied by this device, if it exists, from the provided `player`.
    RemoveDisguise<public>(Player:player):void = external {}

    # Removes any applied disguise from `player`.
    # Includes disguises applied by any disguise device, or by a disguise kit.
    RemoveAnyDisguise<public>(Player:player):void = external {}

    # Signaled when a disguise from this device is successfully applied to `player`.
    ApplyDisguiseEvent<public>:listenable(player) = external {}

    # Signaled when any disguise is successfully applied to `player`.
    # Includes disguises applied by any disguise device, or by a disguise kit.
    ApplyAnyDisguiseEvent<public>:listenable(player) = external {}

    # Signaled when a disguise applied by this device on `player` is broken.
    # The second optional `agent` describes who broke the disguise (the damage source if broken by damage or elimination).
    # The conditions triggering a disguise to break are set in the device's user options.
    BreakDisguiseEvent<public>:listenable(tuple(player, ?agent)) = external {}

    # Signaled when any applied disguise on `player` is broken.
    # Includes disguises applied by any disguise device, or by a disguise kit.
    # The second optional `agent` describes who broke the disguise (the damage source if broken by damage or elimination).
    # The conditions triggering a disguise to break are set in the device's user options.
    BreakAnyDisguiseEvent<public>:listenable(tuple(player, ?agent)) = external {}

    # Signaled when a disguise applied by this device on `player` is removed.
    # Removal can occur from calling the *Remove Disguise* function, or from getting replaced by another disguise.
    # This event will not trigger if the disguise is broken.
    RemoveDisguiseEvent<public>:listenable(player) = external {}

    # Signaled when any applied disguise on `player` is removed.
    # Includes disguises applied by any disguise device, or by a disguise kit.
    # Removal can occur from calling the *Remove Disguise* function, or from getting replaced by another disguise.
    # This event will not trigger if the disguise is broken.
    RemoveAnyDisguiseEvent<public>:listenable(player) = external {}

    # Succeeds if the provided `player` has a disguise applied from this device.
    IsDisguiseApplied<public>(Player:player)<transacts><decides>:void = external {}

    # Succeeds if the provided `player` has any disguise applied.
    # Includes disguises applied by any disguise device, or by a disguise kit.
    IsAnyDisguiseApplied<public>(Player:player)<transacts><decides>:void = external {}

    # Maps to the user option for *Should Apply Disguise on Spawn*.
    # If this is true, the device will apply a disguise to the player as soon as they spawn, so long as they pass the device's filter options.
    var ShouldApplyDisguiseOnPlayerSpawn<public>:logic = external {}

    # Enables this device, allowing it to listen for inputs.
    Enable<override>():void = external {}

    # Disables this device, preventing it from listening to inputs.
    # Disguises applied by this device are not removed when the device is disabled.
    Disable<override>():void = external {}

    # Succeeds if the object is enabled, fails if it is disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ApplyDisguiseEvent` | `listenable(player)` | このデバイスの変装を着けたときに届く。 |
| `ApplyAnyDisguiseEvent` | `listenable(player)` | どの変装でも、着けたときに届く。 |
| `BreakDisguiseEvent` | `listenable(tuple(player, ?agent))` | このデバイスの変装が壊れたときに届く。着けていた人と、壊した人（いなければ空）を渡す。 |
| `BreakAnyDisguiseEvent` | `listenable(tuple(player, ?agent))` | どの変装でも、壊れたときに届く。着けていた人と、壊した人（いなければ空）を渡す。 |
| `RemoveDisguiseEvent` | `listenable(player)` | このデバイスの変装が外されたか、別の変装に替わったときに届く。壊れたときは届かない。 |
| `RemoveAnyDisguiseEvent` | `listenable(player)` | どの変装でも、外されたか替わったときに届く。壊れたときは届かない。 |
| `ShouldApplyDisguiseOnPlayerSpawn` | `var logic` | 出現・復活したときに、自動で変装させるかどうか（詳細パネルの「プレイヤーのスポーン時に変装を適用」、*Apply Disguise on Player Spawn*）。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `ApplyDisguise` | 渡した人を変装させる。 |
| `RemoveDisguise` | このデバイスで着けた変装を外す。 |
| `RemoveAnyDisguise` | どの変装でも外す。 |
| `IsDisguiseApplied` | このデバイスの変装をしていれば成功する。 |
| `IsAnyDisguiseApplied` | 何かの変装をしていれば成功する。 |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。着けている変装は外れない。 |
| `IsEnabled` | 有効なら成功し、無効なら失敗する。 |
