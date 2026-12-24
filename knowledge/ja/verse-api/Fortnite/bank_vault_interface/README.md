# bank_vault_interface

> 要約: 置き型の金庫と装甲輸送車の金庫を、同じコードで扱うための型です。始める・止める・弱点を壊す操作と、開いたことを知らせるイベントを持ちます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
この型の金庫は2種類あります。

| 金庫 | 受け取り方 |
| --- | --- |
| 置き型の扉 | [bank_vault_device](../bank_vault_device/README.md)を、そのまま渡す |
| 装甲輸送車の荷台 | [vehicle_spawner_armored_transport_device](../vehicle_spawner_armored_transport_device/README.md)の`Vault` |

片方だけを使うなら、この型を意識する必要はありません。「どちらの金庫でもよい」という関数やクラスを書くときに、引数やフィールドの型にします。`<epic_internal>`が付いているので、自分のクラスで実装して新しい金庫を作ることはできません。

## 使い方
島にある金庫を、置き型も輸送車もまとめて数え、全部開いたら出口のバリアを消す例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 金庫 1 つ分の見張り
vault_watcher := class:
    Owner:all_vaults_device
    Vault:bank_vault_interface
    var HasOpened:logic = false

    Watch():cancelable =
        Vault.OpenEvent.Subscribe(OnOpened)

    OnOpened(MaybeAgent:?agent):void =
        if (not HasOpened?):
            set HasOpened = true
            Owner.OnVaultOpened()

all_vaults_device := class(creative_device):

    @editable
    Doors:[]bank_vault_device = array{}

    @editable
    Trucks:[]vehicle_spawner_armored_transport_device = array{}

    @editable
    ExitBarrier:barrier_device = barrier_device{}

    var RemainingCount:int = 0
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        var Vaults:[]bank_vault_interface = Doors
        for (Truck : Trucks):
            set Vaults += array{Truck.Vault}
        set RemainingCount = Vaults.Length
        for (Vault : Vaults):
            Watcher := vault_watcher{Owner := Self, Vault := Vault}
            set Subscriptions += array{Watcher.Watch()}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnVaultOpened():void =
        set RemainingCount -= 1
        if (RemainingCount = 0):
            ExitBarrier.Disable()
```

2つの配列を`[]bank_vault_interface`にまとめたので、その先は金庫の種類で分ける必要がありません。`HasOpened`を見ているのは、`Reset`で閉じた金庫がもう一度開いても、1つと数えるためです。

弱点が順番に出る流れ、かかる時間の計算、時間切れでやり直す書き方は、[bank_vault_device](../bank_vault_device/README.md)にまとめています。

## 動きと注意点
v44.00のセッションで、弱点5個の金庫をこの型で受けて順に動かした結果です。

- `PauseSequence`で止めると`IsSequenceActive`は失敗しますが、弱点の番号と体力は読めました。「止まっている」と「始まっていない」は、`GetActiveWeakpointIndex`が成功するかどうかで見分けられます。
- `ForceOpen`で開けたときに届いたのは`OpenEvent`だけで、残りの弱点の`DestroyWeakpointEvent`は届きませんでした。弱点を壊した数でスコアを付けるなら、一気に開けた分は数に入りません。
- `ForceOpen`の後も`GetActiveWeakpointIndex`は最後の弱点の番号を返し、体力は`0.0`でした。開いたかどうかは番号や体力では調べず、`OpenEvent`で受け取ります。
- `Reset`の後は、番号も体力も読めない、始める前の状態に戻りました。

`StartSequence`、`ForceOpen`、`Reset`と、弱点を壊す・回復する関数は、金庫が有効な間に呼びます。

## 宣言
```verse
bank_vault_interface<public> := interface<epic_internal>(enableable):
    # Triggers when the vault sequence is started by a player or event.
    #  * Sends the `agent` that triggered this event, if applicable.
    StartSequenceEvent<public>:listenable(?agent)

    # Triggers when the vault is opened either by the destruction of its weakpoints or by an event.
    #  * Sends the last `agent` that damaged a weakpoint or the `agent` that started the sequence if no external damage was done or none if the sequence was triggered by a function.
    OpenEvent<public>:listenable(?agent)

    # Triggers when a weakpoint is activated. The weakpoint will begin to glow, but does not become vulnerable until a subsequent `WeakpointVulnerableEvent`.
    #  * Sends the `agent` that activated the vault or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    ActivateWeakpointEvent<public>:listenable(tuple(?agent, int))

    # Triggers when a weakpoint becomes vulnerable.
    #  * Sends the `agent` that activated the vault or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    WeakpointVulnerableEvent<public>:listenable(tuple(?agent, int))

    # Triggers when a weakpoint is destroyed.
    #  * Sends the last `agent` that damaged the weakpoint or the `agent` that started the sequence if no external damage was done or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    DestroyWeakpointEvent<public>:listenable(tuple(?agent, int))

    # Destroys the remaining weakpoints and opens the vault door. Requires the device to be enabled.
    ForceOpen<public>():void

    # Begin the sequence of events to open the vault door without thermite, or unpauses the sequence if it was paused. Requires the device to be enabled. Weakpoints can only be damaged while the vault sequence is active.
    StartSequence<public>():void

    # Disable the weakpoint vulnerability and freeze the progress of each one. Weakpoints can only be damaged while the vault sequence is active.
    PauseSequence<public>():void

    # Restores vault to default state, deactivates the device, and heals all weakpoints to max health. Requires the device to be enabled.
    (/Fortnite.com/Devices/bank_vault_interface:)Reset<public>():void

    # Whether the vault sequence is currently active and not paused.
    IsSequenceActive<public>()<transacts><decides>:void

    # Whether the player needs thermite when interacting with the door to start the vault opening sequence.
    var RequireThermite<public>:logic

    # Damage dealt to the active weakpoint each second. Negative numbers heal the weakpoint. Weakpoints can only be damaged while the vault sequence is active.
    var WeakpointDamagePerSecond<public>:float

    # Whether the weakpoint takes damage from weapons and items while vault sequence is active.
    var WeakpointTakesExternalDamage<public>:logic

    # Destroy the active weakpoint. Requires the device to be enabled. Must have active weakpoint.
    DestroyActiveWeakpoint<public>():void

    # Restores the active weakpoint to full health. Requires the device to be enabled. Must have active weakpoint.
    RestoreActiveWeakpoint<public>():void

    # Gets the active weakpoint's index starting at `0`, regardless of device's enabled state. Returns false if there is no active weakpoint, such as when the sequence is not active or directly after a weakpoint is destroyed.
    GetActiveWeakpointIndex<public>()<transacts><decides>:int

    # Gets the total number of weakpoints.
    GetWeakpointCount<public>():int

    # Get active weakpoint's health. If there is no active weakpoint, returns false.
    GetActiveWeakpointHealth<public>()<transacts><decides>:float

    # Set active weakpoint's health. Setting it to `0.0` or false will destroy the weakpoint. Clamps to maximum of WeakpointMaxHealth.
    SetActiveWeakpointHealth<public>(newHealth:float):void

    # The max health of this device's weakpoints.
    var<internal> MaxWeakpointHealth<public>:float
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `StartSequenceEvent` | `listenable(?agent)` | 手順が始まったときに届く。始めた人を渡し、いなければ空。 |
| `OpenEvent` | `listenable(?agent)` | 金庫が開いたときに届く。最後に弱点を攻撃した人か、始めた人を渡す。コードから始めたときは空のことがある。 |
| `ActivateWeakpointEvent` | `listenable(tuple(?agent, int))` | 弱点が光り始めたときに届く。始めた人（いなければ空）と、出た順の番号（0〜4）を渡す。まだダメージは通らない。 |
| `WeakpointVulnerableEvent` | `listenable(tuple(?agent, int))` | 弱点にダメージが通るようになったときに届く。渡す物は`ActivateWeakpointEvent`と同じ。 |
| `DestroyWeakpointEvent` | `listenable(tuple(?agent, int))` | 弱点が壊れたときに届く。最後に攻撃した人（いなければ始めた人か空）と番号を渡す。 |
| `RequireThermite` | `var logic` | 扉を操作して始めるのに、テルミットが要るかどうか。 |
| `WeakpointDamagePerSecond` | `var float` | 出ている弱点が毎秒減る量。負の数なら回復する。 |
| `WeakpointTakesExternalDamage` | `var logic` | 手順の間、武器やアイテムでも弱点が減るかどうか。 |
| `MaxWeakpointHealth` | `var float` | 弱点1つの最大体力。読むだけで、Verseからは変えられない。 |

## 関数
`Enable`・`Disable`・`IsEnabled`は`enableable`から引き継いでいます。

| 関数 | 説明 |
| --- | --- |
| `StartSequence` | テルミットなしで手順を始める。止めていたなら続きから進む。 |
| `PauseSequence` | 弱点の進み具合を保ったまま、手順を止める。止めている間はダメージが通らない。 |
| `ForceOpen` | 残りの弱点を壊して扉を開ける。 |
| `Reset` | 手順を止めて、弱点をすべて最大体力に戻す。続けて使うときの書き方は[bank_vault_device](../bank_vault_device/README.md)を参照。 |
| `IsSequenceActive` | 手順が進んでいれば成功する。一時停止中は失敗する。 |
| `GetWeakpointCount` | 弱点の数を返す。`if`の条件の中では呼べないので、先に変数へ受ける。 |
| `GetActiveWeakpointIndex` | 出ている弱点の番号（0から）を返す。無効の間も読める。出ていなければ失敗する。 |
| `GetActiveWeakpointHealth` | 出ている弱点の体力を返す。出ていなければ失敗する。 |
| `SetActiveWeakpointHealth` | 出ている弱点の体力を変える。最大体力で止まり、`0.0`で壊れる。 |
| `DestroyActiveWeakpoint` | 出ている弱点を壊す。 |
| `RestoreActiveWeakpoint` | 出ている弱点を最大体力に戻す。 |

## 関連
- [bank_vault_device](../bank_vault_device/README.md)
- [vehicle_spawner_armored_transport_device](../vehicle_spawner_armored_transport_device/README.md)
