# powerup_device

> 要約: 拾うと効果が付くパワーアップに共通する、出す・消す・効果の時間・直接付ける、をまとめた親の型です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
この型を直接作ることはできません（`<epic_internal>`）。`@editable`には、付けたい効果の型を書きます。

- [damage_amplifier_powerup_device](../damage_amplifier_powerup_device/README.md): 与えるダメージを増やす
- [health_powerup_device](../health_powerup_device/README.md): 体力やシールドを回復する
- [stat_powerup_device](../stat_powerup_device/README.md): スタットを増減する
- [grind_powerup_device](../grind_powerup_device/README.md): どんな表面でも滑れるようにする
- [visual_effect_powerup_device](../visual_effect_powerup_device/README.md): 光や輪郭線などの見た目を付ける

## 使い方
島に出しておいて拾わせる使い方と、コードから直接付ける使い方があります。次の例は後の方で、すでに効果が付いている人には重ねません。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

blessing_device := class(creative_device):

    @editable
    ShrineButton:button_device = button_device{}

    @editable
    Blessing:damage_amplifier_powerup_device = damage_amplifier_powerup_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Blessing.SetDuration(15.0)
        set Subscriptions = array{ShrineButton.InteractedWithEvent.Subscribe(OnPrayed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPrayed(Agent:agent):void =
        if (not Blessing.HasEffect[Agent]):
            Blessing.Pickup(Agent)
```

`Pickup(Agent)`は、拾ったのと同じ効果をその人に付けます。島にも現れるので、コードからだけ付けるなら手の届かない場所に置きます。拾わせる場合は`Spawn`で出し、`ItemPickedUpEvent`で誰が拾ったかを受け取ります。

### 効果の時間
`SetDuration`で変えた秒数が効くのは、次に付ける分からです。いま効いている人の時間は変わりません。

残り時間は`GetRemainingTime(Agent)`で分かります。返る値には特別な意味のものがあり、`-1.0`は「時間の制限なし」、`0.0`は「付いていない」です。残り時間をバーに出すときは、先にこの2つを分けます。

`HasEffect`は、同じ種類の別のデバイスで付けた効果でも成功します。

### 途中で外す
`Clear(Agent)`で1人から外します。v41.20以降にアップロードしたプロジェクトで使えます。

人を渡さない`Pickup()`と`ClearForAll()`が使えるのは、詳細パネルの「対象」（*Apply To*）が「全てのプレイヤー」のときだけです。

## 宣言
```verse
# Base class for various powerup devices offering common events like `ItemPickedUpEvent`.
powerup_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Signaled when the powerup is picked up by an `agent`.
    # Sends the `agent` that picked up the powerup.
    ItemPickedUpEvent<public>:listenable(agent) = external {}

    # Spawns the powerup into the experience so users can interact with it.
    Spawn<public>():void = external {}

    # Despawns this powerup from the experience.
    Despawn<public>():void = external {}

    # Updates the *Duration* for this powerup, clamped to the Min and Max defined in the device.
    # Will not apply to any currently applied effects.
    SetDuration<public>(Time:float):void = external {}

    # Returns the *Duration* that this powerup will be active for on any player it is applied to.
    GetDuration<public>()<transacts>:float = external {}

    # If the `Agent` has the effect applied to them, this will return the remaining time the effect has.
    # Returns -1.0 if the effect has an infinite duration.
    # Returns 0.0 if the `Agent` does not have the effect applied.
    GetRemainingTime<public>(Agent:agent)<transacts>:float = external {}

    # Returns the `Agent` has the powerup's effect (or another of the same type) applied to them.
    HasEffect<public>(Agent:agent)<transacts><decides>:void = external {}

    # Succeeds if the powerup is currently spawned.
    IsSpawned<public>()<transacts><decides>:void = external {}

    # Grants this powerup to `Agent`.
    Pickup<public>(Agent:agent):void = external {}

    # Grants this powerup without an agent reference.
    # Requires *Apply To* set to *All Players*.
    Pickup<public>():void = external {}

    @available {MinUploadedAtFNVersion := 4120}
    # Removes the powerup effect from `Agent`.
    Clear<public>(Agent:agent):void = external {}

    # Removes the powerup effect without an agent reference.
    # Requires *Apply To* set to *All Players*.
    ClearForAll<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ItemPickedUpEvent` | `listenable(agent)` | 拾われたときに届く。拾った人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Spawn` | パワーアップを島に出す。 |
| `Despawn` | 出ているパワーアップを消す。 |
| `SetDuration` | 効果の秒数を決める。デバイスの上限と下限に収まり、付いている効果には反映されない。 |
| `GetDuration` | 効果の秒数を返す。 |
| `GetRemainingTime` | 渡した人の残り秒数を返す。制限なしなら`-1.0`、付いていなければ`0.0`。 |
| `HasEffect` | 渡した人に、同じ種類の効果が付いていれば成功する。 |
| `IsSpawned` | 島に出ていれば成功する。 |
| `Pickup` | 渡した人に効果を付ける。渡さない形は*Apply To*が*All Players*のときだけ。 |
| `Clear` | 渡した人から効果を外す。 |
| `ClearForAll` | 人を渡さずに効果を外す。*Apply To*が*All Players*のときだけ。 |
