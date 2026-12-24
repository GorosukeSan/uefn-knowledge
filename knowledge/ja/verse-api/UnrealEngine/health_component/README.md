# health_component

> 要約: Scene Graphのentityに体力を持たせるcomponentです。壊せる物や自作の敵を作るときに付けます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 使いどころ
体力、シールドのような層、軽減や弱点の倍率までをまとめて扱えます。プレイヤーの体力を増減したいだけなら、[fort_character](../../Fortnite/fort_character/README.md)の`Damage`や`Heal`を使う方が簡単です。

## 使い方
体力の1本1本を「プール」と呼びます。付けただけではプールが無いので、`AddHealthPool`で足すところから始めます。次の例は、4回インタラクトすると壊れるクリスタルです。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

crystal_health_tag<public> := class(health_pool_tag){}

# 体力 100 のクリスタル。インタラクトするたびに 30 減る
crystal_component<public> := class<final_super>(component):
    @editable
    MaxHealth:float = 100.0

    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if:
            Health := Entity.GetComponent[health_component]
            Interactable := Entity.GetComponent[interactable_component]
        then:
            # シーンに入り直したときに、2回足さない
            if (not Health.GetHealthPool[crystal_health_tag]):
                Health.AddHealthPool(health_pool_entry{Tag := crystal_health_tag{}, CurrentValue := MaxHealth, MaxValue := MaxHealth})
            set Subscriptions = array:
                Health.OnDamaged.Subscribe(OnDamaged)
                Health.OnDied.Subscribe(OnDied)
                Interactable.SucceededEvent.Subscribe(OnHit)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnHit(Agent:agent):void =
        Damage := damage_event:
            Context := health_adjustment_context{Instigator := option{Agent}}
            Entries := array{health_adjustment_entry{HealthDelta := 30.0}}
        Entity.SendUp(Damage)

    OnDamaged(Result:health_adjustment_result):void =
        if (Pool := Entity.GetComponent[health_component].GetHealthPool[crystal_health_tag]):
            Print("残り: {Pool.CurrentValue}")

    OnDied():void =
        Entity.RemoveFromParent()
```

クリスタルのentityに、メッシュ、`health_component`、[basic_interactable_component](../../Verse/basic_interactable_component/README.md)、このcomponentの4つを付けて使います。

ダメージを与える関数はありません。[damage_event](../damage_event/README.md)を作り、相手のentityの`SendUp`で送ります。回復は[healing_event](../healing_event/README.md)を同じように送ります。

体力が無くなっても、entityは自動では消えません。`OnDied`で見た目を消す、報酬を出す、といった続きを自分で書きます。

v44.00では、一部の武器の弾はentityに当たってもダメージになりません。武器で壊せる物にするときは、使う武器で減るかを先に確かめましょう。

## 動きと注意点
### 複数のプール
プールは足した順に減ります。シールドを先に減らしたいなら、シールド、体力の順に足してください。シールドで受けきれなかった分は、次のプールへ回ります。

同じプールを2回足すと2本になります。`CurrentValue`が`MaxValue`を超えていても直されないので、値は足す前に合わせておきます。

### 生きているかの判断
`IsAlive[]`は、残りのあるプールが1つでもあれば成功します。プールを足す前は「生きていない」扱いなので、開始直後に調べると失敗します。

0になった後でも、回復を送ればまた生きている状態に戻ります。倒れた物を復活させたくないなら、`OnDied`でentityを外すか、回復を送らないようにします。

### 効いた量を知る
送った後の`Event.Result`か、`OnDamaged`で届く結果を見ます。残り70の相手に100を送ると、減るのは70で、残りの30は`Excess`に入ります。与えたダメージで得点を付けるなら、送った量ではなく結果の量を使いましょう。

### 軽減と倍率
軽減は、イベント、プール、componentの3か所に付けられ、全部掛け合わされます。どれか1つでも0にすると、ダメージは通りません。書き方は[体力の扱い](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)にあります。

### 使える版
v43.00で入り、v44.00からは公開する島でも使えます。v44.00ではプールをDetailsパネルで設定できなくなったので、コードから足します。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# The default health component: processes damage and healing scene events
# against an ordered array of health pools.
# 
# ==============================================================================
# Scene Events
# 
# Senders BUILD the adjustment event themselves and deliver it with SendUp:
# 
# Event := damage_event:
# Context := health_adjustment_context{Instigator := option{Agent}}
# Entries := array{health_adjustment_entry{HealthDelta := 70.0}}
# Target.SendUp(Event)
# DealtResult := Event.Result
# 
# The event's Modifiers stack is supplied by the sender - gather modifiers
# from participants however your game sees fit before sending.
# 
# OnReceive consumes the first damage_event/healing_event that reaches this
# component: pools are adjusted, the event's Result is set, OnDamaged or
# OnHealed is signaled with that result, and OnDied is signaled when the
# adjustments took IsAlive from succeeding to failing.
# 
# ==============================================================================
# The Math - Layer-Factor Multiplication
# 
# Pools are processed in order; within each pool, entries are processed in
# order. Per (pool, entry), three modifier stack LAYERS are consulted:
# 
# 1. the event's stack     (Event.Modifiers, supplied by the sender)
# 2. the pool's stack      (Pool.DamageModifiers / Pool.HealingModifiers)
# 3. the component's stack (DamageModifiers / HealingModifiers)
# 
# Each layer independently evaluates the REAL entry with natural semantics -
# a stack's modifiers chain internally, and the whole stack's output folds
# to ONE factor:
# 
# Factor = Stack.Evaluate(Entry).HealthDelta / Entry.HealthDelta
# 
# The layer factors MULTIPLY: Multiplier = FEvent * FPool * FComponent. A
# factor of 1.0 is naturally inert; a 0 from ANY layer zeroes the multiplier
# and NULLIFIES the entry (a 0-delta result entry is recorded and nothing
# remains to continue on); a negative factor flips the direction.
# 
# ==============================================================================
# Application, Unwind, and Excess
# 
# Scaled = Remaining * Multiplier
# 
# The pool is first gated by its CanProcessAdjustment. The SIGN of Scaled
# then decides direction: in a damage_event a positive Scaled damages the
# pool toward 0 while a negative Scaled heals it toward MaxValue (a
# healing_event mirrors this). Scaled is negative when the entry's
# HealthDelta or the folded multiplier is negative - a negative HealthDelta
# entry is valid input and starts in the reversed direction. A pool with no
# capacity in that direction is skipped and the entry continues on
# unchanged.
# 
# What the pool absorbs is recorded as a result entry carrying the pool's
# Tag, the entry's Categories, and the direction actually applied
# (damage_tag or healing_tag). Overflow UNWINDS by dividing the multiplier
# back out - Remaining = (Scaled - Absorbed) / Multiplier - and continues to
# the next pool, where the layers are consulted again. Whatever survives
# every pool lands in Result.Excess at its unwound value.
# 
# A zero HealthDelta entry adjusts nothing but still records one 0.0 result
# entry on the pool it would land on (first with capacity in the event's
# direction, else the last eligible pool), with no Excess.
# 
# Example: a 70 damage entry against shields at 50 carrying a 2x pool trait,
# with a 3x record on the event: multiplier 2 * 3 = 6, so 420 to apply;
# shields absorb 50; the remaining 370 unwinds to ~61.7 and continues to
# the next pool at THAT pool's multipliers.
health_component<native><public> := class<final_super>(component):
    # The health pools, in adjustment-application order.
    GetHealthPools<public>()<reads>:[]health_pool_entry = external {}

    # The first pool whose identity Tag is an instance of PoolTag; fails
    #  when none match.
    GetHealthPool<public>(PoolTag:castable_subtype(health_pool_tag))<decides><reads>:health_pool_entry = external {}

    # Appends a pool (applied after the existing pools).
    AddHealthPool<native_callable><public>(Pool:health_pool_entry)<transacts>:void = external {}

    # Removes the given pool instance (health_pool_entry is unique).
    RemoveHealthPool<native_callable><public>(Pool:health_pool_entry)<transacts>:void = external {}

    # Component-layer damage modifier stack.
    var DamageModifiers<public>:health_adjustment_modifier_stack = external {}

    # Component-layer healing modifier stack.
    var HealingModifiers<public>:health_adjustment_modifier_stack = external {}

    # Signaled after a damage event is processed, with the result that was applied.
    OnDamaged<native><final><public>:listenable(health_adjustment_result) = external {}

    # Signaled after a healing event is processed, with the result that was applied.
    OnHealed<native><final><public>:listenable(health_adjustment_result) = external {}

    # Signaled when an adjustment takes IsAlive from succeeding to failing.
    OnDied<native><final><public>:listenable(tuple()) = external {}

    # Signals OnDamaged and broadcasts the native delegate mirror;
    #  native because the underlying event signal is no_rollback.
    SignalDamaged<native><protected>(Result:health_adjustment_result)<transacts>:void

    # Signals OnHealed and broadcasts the native delegate mirror;
    #  native because the underlying event signal is no_rollback.
    SignalHealed<native><protected>(Result:health_adjustment_result)<transacts>:void

    # Signals OnDied and broadcasts the native delegate mirror;
    #  native because the underlying event signal is no_rollback.
    SignalDied<native><protected>()<transacts>:void

    # Succeeds while the component is alive; override to change the gate.
    IsAlive<public>()<decides><reads>:void = external {}

    # Adjustments arrive as scene events (senders build them and SendUp to
    #  the target). A processed event is consumed to stop it climbing past the
    #  first health component; unhandled events keep traversing.
    OnReceive<override>(SceneEvent:scene_event):logic = external {}
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `DamageModifiers` | このcomponentが受けるダメージに掛ける倍率。 |
| `HealingModifiers` | このcomponentが受ける回復に掛ける倍率。 |
| `OnDamaged` | ダメージを処理した後に、結果と一緒に知らせる。 |
| `OnHealed` | 回復を処理した後に、結果と一緒に知らせる。 |
| `OnDied` | 残りのあるプールが無くなったときに知らせる。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetHealthPools` | プールを減る順に全部返す。 |
| `GetHealthPool` | 指定したタグの、最初のプールを返す。無ければ失敗する。 |
| `AddHealthPool` | プールを最後に足す。 |
| `RemoveHealthPool` | 渡したプールを外す。足していない物なら何も起きない。 |
| `SignalDamaged` | 派生クラスから`OnDamaged`を出す。体力は変わらない。 |
| `SignalHealed` | 派生クラスから`OnHealed`を出す。体力は変わらない。 |
| `SignalDied` | 派生クラスから`OnDied`を出す。体力は変わらず、呼んだ回数だけ届く。 |
| `IsAlive` | 残りのあるプールが1つでもあれば成功する。 |
| `OnReceive` | ダメージや回復のイベントを受けたときにエンジンが呼ぶ。 |

## 関連
- [damage_event](../damage_event/README.md)
- [health_pool_entry](../health_pool_entry/README.md)
- [体力の扱い](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)
