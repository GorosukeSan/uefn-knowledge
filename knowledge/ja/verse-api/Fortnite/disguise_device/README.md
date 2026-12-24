# disguise_device

> 要約: プレイヤーに見た目の変装を適用するデバイス。変装の内容と適用条件はデバイス側で定義する。`enableable` を実装する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ApplyDisguiseEvent` | `ApplyDisguiseEvent<public>:listenable(player) = external {}` | この device の変装が `player` に正常に適用されたときに通知する。 |
| `ApplyAnyDisguiseEvent` | `ApplyAnyDisguiseEvent<public>:listenable(player) = external {}` | 何らかの変装が `player` に正常に適用されたときに通知する。どの disguise device による変装も、disguise kit による変装も含む。 |
| `BreakDisguiseEvent` | `BreakDisguiseEvent<public>:listenable(tuple(player, ?agent)) = external {}` | この device が `player` に適用した変装が破られたときに通知する。2 つ目の任意の `agent` は、変装を破った者（ダメージや脱落で破れた場合はダメージの原因）を表す。変装が破れる条件は device のユーザーオプションで設定する。 |
| `BreakAnyDisguiseEvent` | `BreakAnyDisguiseEvent<public>:listenable(tuple(player, ?agent)) = external {}` | `player` に適用されていた何らかの変装が破られたときに通知する。どの disguise device による変装も、disguise kit による変装も含む。2 つ目の任意の `agent` は、変装を破った者（ダメージや脱落で破れた場合はダメージの原因）を表す。変装が破れる条件は device のユーザーオプションで設定する。 |
| `RemoveDisguiseEvent` | `RemoveDisguiseEvent<public>:listenable(player) = external {}` | この device が `player` に適用した変装が解除されたときに通知する。解除は、*Remove Disguise* 関数の呼び出しや、別の変装への置き換えで起こる。変装が破られた場合、この event は発火しない。 |
| `RemoveAnyDisguiseEvent` | `RemoveAnyDisguiseEvent<public>:listenable(player) = external {}` | `player` に適用されていた何らかの変装が解除されたときに通知する。どの disguise device による変装も、disguise kit による変装も含む。解除は、*Remove Disguise* 関数の呼び出しや、別の変装への置き換えで起こる。変装が破られた場合、この event は発火しない。 |
| `ShouldApplyDisguiseOnPlayerSpawn` | `var ShouldApplyDisguiseOnPlayerSpawn<public>:logic = external {}` | *Should Apply Disguise on Spawn* ユーザーオプションに対応する。true の場合、プレイヤーが device のフィルターオプションを満たしていれば、スポーンしてすぐに device がそのプレイヤーに変装を適用する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [ApplyDisguise](ApplyDisguise.md) | `player` にディスガイズを適用する。デバイスのフィルターを通らない場合や、別のディスガイズがあり *Stomp Existing Disguise* が false の場合は適用されない。 |
| [RemoveDisguise](RemoveDisguise.md) | このデバイスが適用したディスガイズがあれば、`player` から解除する。 |
| [RemoveAnyDisguise](RemoveAnyDisguise.md) | `player` から適用中のディスガイズを解除する。他のディスガイズデバイスやディスガイズキットによるものも含む。 |
| [IsDisguiseApplied](IsDisguiseApplied.md) | `player` にこのデバイスのディスガイズが適用されていれば成功する（`<decides>`）。 |
| [IsAnyDisguiseApplied](IsAnyDisguiseApplied.md) | `player` に何らかのディスガイズが適用されていれば成功する（`<decides>`）。他のディスガイズデバイスやディスガイズキットによるものも含む。 |
| [Enable](Enable.md) | このデバイスを有効にし、入力を待ち受けるようにする。 |
| [Disable](Disable.md) | このデバイスを無効にし、入力の待ち受けを止める。このデバイスが適用したディスガイズは無効化しても解除されない。 |
| [IsEnabled](IsEnabled.md) | 有効なら成功し、無効なら失敗する（`<decides>`）。 |
