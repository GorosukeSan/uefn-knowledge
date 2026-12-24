# bank_vault_device

> 要約: 光る弱点を順番に壊していくと開く、金庫の扉です。始める・止める・弱点の体力を変える、をコードから操作できます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
襲撃ゲームの山場や、敵が押し寄せる中で扉が開くのを待つ場面に使います。ただ開けばよい扉なら、バリアやプロップを消す方が簡単です。

## 使い方
置いただけだと、扉を操作して始めるにはテルミットが要ります。この例ではレバーから始められるようにして、制限時間内に開かなければ最初からやり直しにします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

vault_heist_device := class(creative_device):

    @editable
    Lever:button_device = button_device{}

    @editable
    Vault:bank_vault_device = bank_vault_device{}

    @editable
    RewardGranter:item_granter_device = item_granter_device{}

    @editable
    LimitSeconds:float = 180.0

    OnBegin<override>()<suspends>:void =
        # 撃っても弱点が減るようにする
        set Vault.WeakpointTakesExternalDamage = true
        loop:
            # コードから始めるとイベントの agent が空のことがあるので、始めた人を持っておく
            Starter := Lever.InteractedWithEvent.Await()
            # コードから始めるときは、テルミットは要らない
            Vault.StartSequence()
            IsOpened := race:
                block:
                    Vault.OpenEvent.Await()
                    true
                block:
                    Sleep(LimitSeconds)
                    false
            if (IsOpened?):
                RewardGranter.GrantItem(Starter)
                break
            Vault.Reset()
            Vault.Enable()
```

`StartSequence`で始めると、弱点が1つずつ順に出ます。弱点が光った時点で`ActivateWeakpointEvent`、ダメージが通るようになった時点で`WeakpointVulnerableEvent`が届きます。2つの間は、撃っても減りません。

弱点は、放っておいても`WeakpointDamagePerSecond`のぶんずつ減ります。v44.00の元の設定は、弱点5個、体力750、毎秒25でした。毎秒25のままなら、弱点が光ってから攻撃が通るまでの「初期弱点のディレイ」（*Initial Weakpoint Delay*、デフォルトは6秒）と合わせて1個に約36秒、5個で約3分かかります。ただし、詳細パネルの「ウィークポイントの1秒あたりのパッシブダメージ」（*Weakpoint Passive Damage Per Second*）がデフォルトの「上書きしない」だと、減る量は時間がたつほど増えます。`LimitSeconds`は、試しながら決めてください。

武器でも弱点を減らせるのは、`WeakpointTakesExternalDamage`が`true`のときです。詳細パネルのデフォルトもオンなので、時間だけで開く扉にしたいなら`false`にします。`WeakpointDamagePerSecond`に負の数を入れると弱点が回復するので、「撃ち続けないと開かない扉」も作れます。

### 途中で止める・助ける
`PauseSequence`で進み具合を保ったまま止まり、もう一度`StartSequence`を呼ぶと続きから進みます。1つ飛ばすなら`DestroyActiveWeakpoint`、すぐに開けるなら`ForceOpen`です。

弱点に関する関数は、弱点が出ているときだけ働きます。`GetActiveWeakpointIndex`と`GetActiveWeakpointHealth`は、始める前や、1つ壊れた直後には失敗します。体力をHUDに出すなら、失敗したときは前の表示を残すか、隠すかを決めておきます。

## 動きと注意点
- イベントが渡す`?agent`は、コードから始めると空のことがあります。報酬を渡す相手が要るなら、始めた人を自分の変数で覚えておきます。
- 無効の間は、`StartSequence`を呼んでも始まりません（v44.00）。
- `Reset`は、手順を止めて弱点を元に戻します。digestには「デバイスを無効にする」とありますが、v44.00では`IsEnabled`は成功したままでした。例のように`Enable`を続けて呼んでおけば、どちらの動きでも次の`StartSequence`でやり直せます。無効のときに`Reset`を呼んでも、有効には戻りません。
- `SetActiveWeakpointHealth`は最大体力で止まり、`0.0`を入れると弱点が壊れます。

## 宣言
```verse
# A vault door that requires a start of a sequence to damage a number of weakpoints to open.
bank_vault_device<public> := class<concrete><final>(creative_device_base, bank_vault_interface):
    # Enable the device.
    Enable<override>():void = external {}

    # Disable the device. Pauses vault sequence.
    Disable<override>():void = external {}

    # Succeeds if the device is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Triggers when the vault sequence is started by a player or event.
    #  * Sends the `agent` that triggered this event, if applicable.
    StartSequenceEvent<override>:listenable(?agent) = external {}

    # Triggers when the vault is opened either by the destruction of its weakpoints or by an event.
    #  * Sends the last `agent` that damaged a weakpoint or the `agent` that started the sequence if no external damage was done or none if the sequence was triggered by a function.
    OpenEvent<override>:listenable(?agent) = external {}

    # Triggers when a weakpoint is activated. The weakpoint will begin to glow, but does not become vulnerable until a subsequent `WeakpointVulnerableEvent`.
    #  * Sends the `agent` that activated the vault or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    ActivateWeakpointEvent<override>:listenable(tuple(?agent, int)) = external {}

    # Triggers when a weakpoint becomes vulnerable.
    #  * Sends the `agent` that activated the vault or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    WeakpointVulnerableEvent<override>:listenable(tuple(?agent, int)) = external {}

    # Triggers when a weakpoint is destroyed.
    #  * Sends the last `agent` that damaged the weakpoint or the `agent` that started the sequence if no external damage was done or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    DestroyWeakpointEvent<override>:listenable(tuple(?agent, int)) = external {}

    # Destroys the remaining weakpoints and opens the vault door. Requires the device to be enabled.
    ForceOpen<override>():void = external {}

    # Begin the sequence of events to open the vault door without thermite, or unpauses the sequence if it was paused. Requires the device to be enabled. Weakpoints can only be damaged while the vault sequence is active.
    StartSequence<override>():void = external {}

    # Disable the weakpoint vulnerability and freeze the progress of each one. Weakpoints can only be damaged while the vault sequence is active.
    PauseSequence<override>():void = external {}

    # Restores vault to default state, deactivates the device, and heals all weakpoints to max health. Requires the device to be enabled.
    (/Fortnite.com/Devices/bank_vault_interface:)Reset<override>():void = external {}

    # Whether the vault sequence is currently active and not paused.
    IsSequenceActive<override>()<transacts><decides>:void = external {}

    # Whether the player needs thermite when interacting with the door to start the vault opening sequence.
    var RequireThermite<override>:logic = external {}

    # Damage dealt to the active weakpoint each second. Negative numbers heal the weakpoint. Weakpoints can only be damaged while the vault sequence is active.
    var WeakpointDamagePerSecond<override>:float = external {}

    # Whether the weakpoint takes damage from weapons and items while vault sequence is active.
    var WeakpointTakesExternalDamage<override>:logic = external {}

    # Destroy the active weakpoint. Requires the device to be enabled. Must have active weakpoint.
    DestroyActiveWeakpoint<override>():void = external {}

    # Restores the active weakpoint to full health. Requires the device to be enabled. Must have active weakpoint.
    RestoreActiveWeakpoint<override>():void = external {}

    # Gets the active weakpoint's index starting at `0`, regardless of device's enabled state. Returns false if there is no active weakpoint, such as when the sequence is not active or directly after a weakpoint is destroyed.
    GetActiveWeakpointIndex<override>()<transacts><decides>:int = external {}

    # Gets the total number of weakpoints.
    GetWeakpointCount<override>():int = external {}

    # Get active weakpoint's health. If there is no active weakpoint, returns false.
    GetActiveWeakpointHealth<override>()<transacts><decides>:float = external {}

    # Set active weakpoint's health. Setting it to `0.0` will destroy the weakpoint. Clamps to maximum of WeakpointMaxHealth.
    SetActiveWeakpointHealth<override>(NewHealth:float):void = external {}

    # The max health of this device's weakpoints.
    var MaxWeakpointHealth<override>:float = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `StartSequenceEvent` | `listenable(?agent)` | 手順が始まったときに届く。始めた人を渡し、いなければ空。 |
| `OpenEvent` | `listenable(?agent)` | 金庫が開いたときに届く。最後に弱点を攻撃した人か、始めた人を渡す。コードから始めたときは空のことがある。 |
| `ActivateWeakpointEvent` | `listenable(tuple(?agent, int))` | 弱点が光り始めたときに届く。番号（0〜4）は出た順。この時点ではまだダメージは通らない。 |
| `WeakpointVulnerableEvent` | `listenable(tuple(?agent, int))` | 弱点にダメージが通るようになったときに届く。番号は出た順。 |
| `DestroyWeakpointEvent` | `listenable(tuple(?agent, int))` | 弱点が壊れたときに届く。最後に攻撃した人（いなければ始めた人か空）と番号を渡す。 |
| `RequireThermite` | `var logic` | 扉を操作して始めるのに、テルミットが要るかどうか。元は`true`（v44.00）。 |
| `WeakpointDamagePerSecond` | `var float` | 出ている弱点が毎秒減る量。負の数なら回復する。 |
| `WeakpointTakesExternalDamage` | `var logic` | 手順の間、武器やアイテムでも弱点が減るかどうか。 |
| `MaxWeakpointHealth` | `var float` | 弱点1つの最大体力。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。進行中の手順は一時停止する。 |
| `IsEnabled` | 有効なら成功し、無効なら失敗する。 |
| `ForceOpen` | 残りの弱点を壊して扉を開ける。 |
| `StartSequence` | テルミットなしで手順を始める。止めていたなら続きから進む。 |
| `PauseSequence` | 弱点の進み具合を保ったまま、手順を止める。 |
| `Reset` | 手順を止めて、弱点をすべて最大体力に戻す。 |
| `IsSequenceActive` | 手順が進んでいれば成功する。一時停止中は失敗する。 |
| `DestroyActiveWeakpoint` | 出ている弱点を壊す。 |
| `RestoreActiveWeakpoint` | 出ている弱点を最大体力に戻す。 |
| `GetActiveWeakpointIndex` | 出ている弱点の番号（0から）を返す。出ていなければ失敗する。 |
| `GetWeakpointCount` | 弱点の数を返す。 |
| `GetActiveWeakpointHealth` | 出ている弱点の体力を返す。出ていなければ失敗する。 |
| `SetActiveWeakpointHealth` | 出ている弱点の体力を変える。`0.0`で壊れる。 |

## 関連
- [vehicle_spawner_armored_transport_device](../vehicle_spawner_armored_transport_device/README.md)
