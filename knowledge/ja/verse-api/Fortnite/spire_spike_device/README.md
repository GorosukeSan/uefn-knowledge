# spire_spike_device

> 要約: 近づいた人をノックバックさせる柱です。壊すとアイテムを落とします。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「飛ばされる前に壊せるか」を競う、宝箱と罠を兼ねた障害物です。撃ってくる敵が欲しい場合は[scout_spire_device](../scout_spire_device/README.md)を使います。

ノックバックされた人は、ダメージも落下ダメージも受けません。倒すための罠ではなく、位置を崩すための罠です。

## 使い方
次の例は、近づいただけでは反応せず、撃たれるとチャージを始める柱です。壊すと、30秒後にまた現れます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

shot_charged_spike_device := class(creative_device):

    @editable
    Spike:spire_spike_device = spire_spike_device{}

    @editable
    RespawnSeconds:float = 30.0

    OnBegin<override>()<suspends>:void =
        set Spike.ShouldChargeKnockbackOnPlayerProximity = false
        set Spike.ShouldKnockbackChargeFromTakingDamage = true
        set Spike.KnockbackChargeTimerLength = 2.0
        set Spike.KnockbackTriggerRange = 6.0
        # 開始時に出ていない設定でも動くように、1 本目もここで出す
        Spike.Spawn()
        loop:
            Spike.DestroyEvent.Await()
            Sleep(RespawnSeconds)
            Spike.Spawn()
```

チャージが始まるきっかけは2つあり、別々に切り替えられます。

- `ShouldChargeKnockbackOnPlayerProximity`: 人が範囲に入ったとき
- `ShouldKnockbackChargeFromTakingDamage`: ダメージを受けたとき

ダメージの方は、チャージ中に撃たれると最初からやり直しになります。撃ち続けている間はノックバックが来ないので、連射できる武器が有利です。

コードから動かす場合は、`ChargeKnockback`でチャージを始め、`Knockback`ですぐに発動させます。

## 動きと注意点
- `KnockbackChargeTimer`（残り時間）に値を入れると、今の残りだけでなく、次からのチャージの長さも変わります。チャージしていないときに読むと`0.0`です。
- `KnockbackTriggerRange`は、反応する距離とノックバックが届く範囲を兼ねています。単位はメートルで、2〜10です。
- アイテムを落とすのは`Destroy`の方で、`Despawn`では落としません。`CanGrantItems`を`false`にすると、壊しても落とさなくなります。
- `CurrentHealth`に`0.0`以下を入れると壊れます。`MaxHealth`を変えると、今の体力も同じ比率で増減します。

## 宣言
```verse
# A Destroyable environment prop that when destroyed, drops loot. When players approach the Spire Spike, they start a countdown to a knockback ability. When players are knocked back, they do not receive damage from the knockback ability or take fall damage. They can destroy structures near the knockback location. Damaging the spike can also start the countdown to the knockback or restart the countdown if it is already started.
spire_spike_device<public> := class<concrete><final>(creative_device_base):
    # Triggers when the Spire Spike does its knockback ability.
    KnockbackEvent<public>:listenable(tuple()) = external {}

    # Triggers when the Spire Spike is destroyed.
    # Includes the `agent` that destroyed it, if any.
    DestroyEvent<public>:listenable(?agent) = external {}

    # Destroy the Spire Spike. Will cause the Spire Spike to drop its loot.
    Destroy<public>(Instigator:?agent):void = external {}

    # Spawn the Spire Spike. Resets CurrentHealth back to max health. Resets any timers currently active.
    Spawn<public>():void = external {}

    # Despawns the Spire Spike. It will not drop loot.
    Despawn<public>():void = external {}

    # Returns if Spire Spike is currently spawned.
    IsSpawned<public>()<transacts><decides>:void = external {}

    # The current health of the Spire Spike. Setting to `0.0` or negative will destroy the Spire Spike. Clamps to the maximum of MaxHealth.
    var CurrentHealth<public>:float = external {}

    # The max health of the Spire Spike. Must be greater than or equal to `1.0`. Current health will be scaled up or down based on the scale difference between the old and new MaxHealth.
    var MaxHealth<public>:float = external {}

    # Determines if the Spire Spike can take any damage.
    var IsInvulnerable<public>:logic = external {}

    # Determine if the Spire Spike should drop loot when destroyed or not.
    var CanGrantItems<public>:logic = external {}

    # Determines if the knockback ability should charge once a player has entered the trigger range.
    var ShouldChargeKnockbackOnPlayerProximity<public>:logic = external {}

    # Determines if taking damage should start the knockback charge timer. If the timer was already active and this is true, taking damage will restart the timer.
    var ShouldKnockbackChargeFromTakingDamage<public>:logic = external {}

    # The range (in meters) a player needs to be within to trigger the proximity countdown. This is also the range of the knockback abilities affected targets. Clamped between `2.0` and `10.0`.
    var KnockbackTriggerRange<public>:float = external {}

    # Horizontal force on the knockback ability. Clamped between `0.0` and `100.0`.
    var HorizontalKnockbackMultiplier<public>:float = external {}

    # Vertical force on the knockback ability. Clamped between `0.0` and `100.0`.
    var VerticalKnockbackMultiplier<public>:float = external {}

    # Additive vertical force on the knockback ability. Clamped between `0.0` and `100.0`.
    var AdditionalVerticalKnockback<public>:float = external {}

    # Determines if structures should be destroyed if a player is knocked back into them.
    var ShouldKnockbackDestroyStructures<public>:logic = external {}

    # The length of the knockback charge timer in seconds, regardless of the timer's current state. Clamped between `0.0` and `60.0`.
    var KnockbackChargeTimerLength<public>:float = external {}

    # The remaining time (in seconds) on the knockback charge timer. Clamped between `0.0` and `60.0`.
    #  * When setting, this also sets the length of this Spire Spike's future knockback charge timers.
    #  * If there is no active timer, getting returns `0.0`.
    var KnockbackChargeTimer<public>:float = external {}

    # Force the Spire Spike to trigger its knockback ability immediately.
    Knockback<public>():void = external {}

    # Force begins the knockback charge timer. Will restart the charge timer if already active.
    ChargeKnockback<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `KnockbackEvent` | `listenable(tuple())` | ノックバックを使ったときに届く。 |
| `DestroyEvent` | `listenable(?agent)` | 壊れたときに届く。壊した人がいれば渡す。 |
| `CurrentHealth` | `float` | 今の体力。`0.0`以下にすると壊れる。 |
| `MaxHealth` | `float` | 体力の最大値（1以上）。変えると今の体力も同じ比率で変わる。 |
| `IsInvulnerable` | `logic` | ダメージを受けないようにするか。 |
| `CanGrantItems` | `logic` | 壊れたときにアイテムを落とすか。 |
| `ShouldChargeKnockbackOnPlayerProximity` | `logic` | 人が範囲に入るとチャージを始めるか。 |
| `ShouldKnockbackChargeFromTakingDamage` | `logic` | ダメージでチャージを始めるか。チャージ中なら最初からやり直す。 |
| `KnockbackTriggerRange` | `float` | 反応する距離と、ノックバックが届く範囲（2〜10m）。 |
| `HorizontalKnockbackMultiplier` | `float` | 横へ飛ばす力（0〜100）。 |
| `VerticalKnockbackMultiplier` | `float` | 上へ飛ばす力（0〜100）。 |
| `AdditionalVerticalKnockback` | `float` | 上へ飛ばす力に加算する分（0〜100）。 |
| `ShouldKnockbackDestroyStructures` | `logic` | 飛ばされた人がぶつかった建築物を壊すか。 |
| `KnockbackChargeTimerLength` | `float` | チャージの長さ（0〜60秒）。 |
| `KnockbackChargeTimer` | `float` | チャージの残り時間（0〜60秒）。入れると、次からの長さも変わる。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Destroy` | 壊してアイテムを落とす。壊した人を`?agent`で渡せる。 |
| `Spawn` | 出現させる。体力は最大値に戻り、動いているタイマーもリセットされる。 |
| `Despawn` | アイテムを落とさずに消す。 |
| `IsSpawned` | 出現していれば成功する。 |
| `Knockback` | すぐにノックバックを使う。 |
| `ChargeKnockback` | チャージを始める。チャージ中なら最初からやり直す。 |
