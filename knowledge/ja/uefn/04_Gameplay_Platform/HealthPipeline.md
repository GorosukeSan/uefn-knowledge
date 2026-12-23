# ヘルスパイプライン（health_component・damage_event・modifier）

> 要約: 自作のentityに体力を持たせたい、ダメージを送ったのに効いたかわからない、軽減や倍率を挟みたい、というときの`/UnrealEngine.com/HealthPipeline`の使い方を紹介します。プレイヤーと野生動物の違いも扱います。
> 対象: UEFN v44.00 ／ 確かさ: v44.00 の digest の宣言とリリースノートが中心。v43.00 で実機確認した項目は版を付けた

## 先に知っておきたいこと

体力の仕組みは、Scene Graphのcomponentとイベントでできています。`health_component`がプール（`health_pool_entry`）の並びを持ち、`damage_event`や`healing_event`をscene_eventとして受けて処理します。

`health_component`、`damage_event`、`healing_event`、`fort_health` / `fort_shield` / `fort_overshield`などには`@experimental`が付いていないので、島を公開できます。実際の公開検証は未検証です。

注意したいのは、**v44.00ではプールをDetailsパネルやarchetypeで設定できない**ことです。`@editable`だった`health_component.HealthPools`は削除されて、`GetHealthPools` / `GetHealthPool` / `AddHealthPool` / `RemoveHealthPool`のコードで設定します。**配置済みのentityに保存されていたプールの値は捨てられます**。

また、ダメージが効いたかを`SendUp`の戻り値（consumed）で判断すると、プレイヤーと野生動物では外れます。プレイヤーのキャラクターentityにも`health_component`は付いていますが、参加直後はdamage_eventが効かないことがあります。

## 使い方

### 1. 自作entityに体力を持たせる

（型チェック済み・v44.00）

```verse
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/HealthPipeline }

target_hp_tag := class(health_pool_tag){}

MakeTarget(Parent:entity):health_component =
    Target := entity{}
    Health := health_component{Entity := Target}
    Target.AddComponents(array{Health})
    Parent.AddEntities(array{Target})
    Health.AddHealthPool(health_pool_entry{Tag := target_hp_tag{}, CurrentValue := 100.0, MaxValue := 100.0})
    Health

target_spawner_component<public> := class<final_super>(component):

    var TargetHealth : ?health_component = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        NewHealth := MakeTarget(Entity)
        set TargetHealth = option{NewHealth}
```

呼び出し側のcomponentが`OnBeginSimulation`で`MakeTarget`を呼び、返ってきた`health_component`を使う形です。

`health_component`をentityに付けて、`AddHealthPool`でプールを足します。プールは後ろに足されて、並び順に適用されます。見分けるのは`health_pool_tag`の派生のタグです。外すときは`RemoveHealthPool(Pool)`で、`health_pool_entry`は`<unique>`なので足したインスタンスを渡します。

レベルに置いたentityの体力も、Detailsでは入れずにコードから足します。v43.12までにDetailsで入れたプールはv44.00で消えるので、作り直してください。これでdamage_eventとhealing_eventを受けられるようになります。

プールを選ぶときは、`GetHealthPools()[0]`ではなく`GetHealthPool[target_hp_tag]`（`<decides>`）で取ってください（[01_VerseLanguage/ApiBehaviorGotchas](../01_VerseLanguage/ApiBehaviorGotchas.md)の7c）。

### 2. ダメージ・回復はscene_eventを作ってSendUpする

（型チェック済み・v44.00）

```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/HealthPipeline }

DealDamage(Target:entity, Amount:float):?health_adjustment_result =
    Event := damage_event:
        Context := health_adjustment_context{}
        Entries := array{health_adjustment_entry{HealthDelta := Amount}}
    Target.SendUp(Event)
    Event.Result

damage_example_component<public> := class<final_super>(component):

    OnSimulate<override>()<suspends>:void =
        Sleep(1.0)
        MaybeResult := DealDamage(Entity, 10.0)
        if (Result := MaybeResult?):
            Print("Damage applied: {Result.Results.Length} entries")
        else:
            Print("No result")
```

送る側がイベントを作り、相手のentityの`SendUp`で届けます。最初に当たった`health_component`が処理して、イベントの`Result`に結果を入れてくれます。呼び出し側は、その結果を画面やログに使います。

自作entityでは、`SendUp`がtrue（consumed）を返してプールが減ります。回復したい場合は、`healing_event`で同じ形です。

誰が与えたかは、`health_adjustment_context{Instigator := option{AttackerEntity}}`で渡します（`Instigator`は`?entity`）。関わったentityは`Participants:[]entity`です。v43.12までの`Contributors`から名前が変わりました。

### 3. 軽減・倍率はmodifierをAddModifierで差し込む

（型チェック済み・v44.00）

```verse
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/HealthPipeline }

scale_modifier := class(health_adjustment_modifier):
    Scale:float = 0.5
    Evaluate<override>(InValue:health_adjustment_entry)<reads>:health_adjustment_entry =
        health_adjustment_entry{HealthDelta := InValue.HealthDelta * Scale, Categories := InValue.Categories}

guard_component<public> := class<final_super>(component):

    var GuardHandle : ?cancelable = false

    # 効果が始まったとき
    StartGuard():void =
        if (Health := Entity.GetComponent[health_component]):
            set GuardHandle = option{Health.DamageModifiers.AddModifier(scale_modifier{Scale := 0.5})}

    # 効果が切れたとき
    EndGuard():void =
        if (Guard := GuardHandle?):
            Guard.Cancel()
        set GuardHandle = false
```

`health_adjustment_modifier`を継承して、`Evaluate`をoverrideします。`health_component.DamageModifiers.AddModifier(Modifier)`で差し込むと、戻り値の`cancelable`で外せます。覚えておいて、効果が切れたら外してあげましょう。

`AddModifier`の引数は1つで、**スタックの末尾に足します**。足した順に評価されるのはdigestの説明に基づくもので、実機では未検証です。

v43.00では`AddModifier(Modifier, Position)`で位置を指定できて、「x0.5（位置1）」→「-5（位置2）」で40ダメージが15になりました。v44.00では足す順で順番を決めます。

`OnDamaged`に届く`health_adjustment_result.Results`は、modifierを適用した後の値です。

modifierの層は、「イベントの`Modifiers`」「プールの`DamageModifiers`」「componentの`DamageModifiers`」の3つです。層の中ではmodifierが順につながります。層ごとの出力を「出力÷入力」の倍率にして、3層の倍率を掛け合わせます。どれかの層が0ならそのentryは無効で、負なら向きが反転します。実機で確かめたのはcomponentの層だけです。

プールに入りきらなかった分は、倍率で割り戻して次のプールへ進み、そこで層の倍率をもう一度掛けます。全部のプールを通っても残った分が`Result.Excess`です。

ちなみに、評価中の`Context` / `Target` / `Pool`は`PreEvaluate` / `PostEvaluate`で受け取れます（`<protected>`のvar）。

「プールを飛ばす」と「完全に止める」は別の道具です。

| やりたいこと | 方法 | その後 |
|---|---|---|
| シールドだけ素通りさせる | プールの`CanProcessAdjustment`を失敗させます | そのプールは飛ばされ、次のプールへ進みます |
| 完全に無効にする | modifierが0を返します | entryが取り消され、後ろのプールへは進みません |

`CanProcessAdjustment`が受け取るのは、entry（`HealthDelta`と`Categories`）だけです。ゲートをタグで決めたい場合は、送る側がentryに付けておきましょう。modifierで`Categories`を変えても、ゲートや結果には効かないと考えてください。

向きは正負で決まります。`damage_event`の正の値はプールを0へ、負の値は最大値へ動かします（回復）。`healing_event`はその逆です。満タンへの回復のように、向きに余白が無いプールは飛ばされます。

「攻撃側が強化中ならダメージを増やす」場合は、2回目のダメージを送らないのが素直です。受ける側のcomponent層のmodifierで、`Context.Instigator`を見て倍率を掛けます（詳しくは9）。

### 4. 死亡とExcess

（型チェック済み・v44.00）

```verse
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/HealthPipeline }

death_watch_component<public> := class<final_super>(component):

    var DiedSubscription : ?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Health := Entity.GetComponent[health_component]):
            set DiedSubscription = option{Health.OnDied.Subscribe(OnTargetDied)}

    OnEndSimulation<override>():void =
        if (Subscription := DiedSubscription?):
            Subscription.Cancel()
        (super:)OnEndSimulation()

    OnTargetDied():void =
        Print("Broken")
```

プールが尽きると`IsAlive[]`が失敗し、`OnDied`が届きます。`OnDied`は`listenable(tuple())`です。空のタプルは引数無しを表すので、ハンドラは引数無しの`():void`で書きます。`cancelable`は保持しておいて、終了時に解除しましょう。

プールに入りきらなかった分は`Result.Excess`に入ります。500ダメージでは、Excessが1件ありました。

`SendUp`は対象のentityから親へ上がり、最初に届いた`health_component`が処理して止まります。子のhitboxに送っても、親の体力に入るというわけです。どのcomponentにも届かなければ、`Result`はfalseのままです。

`health_adjustment_context`の`Instigator`や`Participants`は、component自身は読みません。modifierや自作ロジックが「誰が」を見るための入れ物です。

`IsAlive[]`をmodifierの中で呼ぶと、そのhitを適用する前の状態が返ります。死亡は`OnDied`、受けた結果は`OnDamaged` / `OnHealed`で見てください。

### 5. プレイヤーのキャラクターentity

`fort_character.GetEntity[]`のentityには、`health_component`があります。プールは3つで、`GetHealthPools()`の順はovershield → shield → healthです。

| プール | 値（現在/最大） |
|---|---|
| `fort_overshield` | 0/0 |
| `fort_shield` | 0/100 |
| `fort_health` | 100/100 |

値は`fort_character.GetHealth()` / `GetShield()`と一致しました。取り出すときは、`/Fortnite.com/FortHealthPipeline`のタグで`GetHealthPool[fort_health_tag]`のようにします。先頭はシールドではなくovershieldなので、添字で取らないでください。

プレイヤーに`SendUp`したdamage_eventは、**効いてもconsumedがいつもfalse**です。効いたかどうかは`GetHealth()`の前後差で見ます。

参加から十数秒たった後は体力が減りました。開始の約6秒後に送ったときは減りませんでした。`fort_character.Damage`も参加直後は効かないので、スポーン保護とみられますが、原因は未検証です。開始直後に当てる処理は、着地と数秒の待ちを入れてから送りましょう。

プールの値を書き換えたときにHUDへ反映されるか、プレイヤーに自作プールを足せるかは未検証です。

また、v44.00には既知の制限があります。NPCテンプレート以外のentityでは、`fort_health`などのFortniteの体力が効きません。一部の武器はentityにダメージを与えません。継続ダメージ（DoT）は、入ったときに1回だけ当たります。

### 6. 野生動物

野生動物（`wildlife_template`の派生）は、`HealthComponent`にhealthプールを1つ持っています（[WildlifeEntities](WildlifeEntities.md)）。

damage_eventを`SendDown`で送ると、consumedがfalseなのに体力が減った回と、trueなのに減らなかった回がありました。consumedは当てにならないので、プールの`CurrentValue`の前後差で見てください。

v44.00の既知の制限で、野生動物では`AddHealthPool` / `RemoveHealthPool`が効かず、シールドがダメージを吸収しません。野生動物の体力は、プールの値を読むだけにしましょう。

### 7. 公開

v44.00で`@experimental`が外れたので、公開をブロックする理由は無くなりました。実際の公開検証は未検証です。

もしv43.xで「公開する島では体力を自前の値で持つ」代替を作っていた場合は、HealthPipelineへ寄せられます。ただし、野生動物・DoT・一部の武器など、上の既知の制限に当たる所は代替を残してください。

### 8. 従来の`Damage` / `DamagedEvent`で「誰が・何で」を渡す

（型チェック済み・v44.00）

```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }

trap_damage_source := class<castable>(game_action_causer){}

DealTrapDamage(Target:fort_character, Owner:agent, Source:trap_damage_source):void =
    Target.Damage(damage_args{Instigator := option{Owner.GetInstigator()}, Source := option{Source}, Amount := 20.0})

trap_damage_watcher := class:
    # 呼び出し側は戻り値の cancelable を保持し、不要になったら Cancel する
    Watch(Target:fort_character):cancelable =
        Target.DamagedEvent().Subscribe(OnDamaged)

    OnDamaged(Result:damage_result):void =
        if (Causer := Result.Source?, Trap := trap_damage_source[Causer]):
            Print("罠のダメージ: {Result.Amount}")

# 置き場所: レベルに 1 つ置くデバイス。開始時にいる各プレイヤーを購読してから、罠のダメージを与える
trap_demo_device := class(creative_device):

    var Subscriptions : []cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Source := trap_damage_source{}
        Watcher := trap_damage_watcher{}
        for (Player : GetPlayspace().GetPlayers(), Character := Player.GetFortCharacter[]):
            set Subscriptions += array{Watcher.Watch(Character)}
            DealTrapDamage(Character, Player, Source)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
```

APIはdigestの宣言で、実行時の動きはまだ確認していません。`fort_character`などの`damageable`は、`Damage(damage_args)`を受けます。`Damage(Amount)`だけだと、与えた人の情報が残りません。呼び出し側は、`DamagedEvent`を購読してから`DealTrapDamage`を呼びます。

`Instigator:?game_action_instigator`は与えた人です。agentはそのまま入らないので、`Agent.GetInstigator()`で変換します。受け取る側は`GetInstigatorAgent[]`でagentに戻します。

`Source:?game_action_causer`は、武器や乗り物などの与えたモノです。`game_action_causer`は公開のinterfaceなので、自作クラスに実装して渡せます。受け取る側で`damage_result.Source`を自作クラスへキャストすれば、どの仕組みのダメージかを見分けられます。

ちなみに、`damage_args`で与えたダメージでは画面のダメージの数字が出なかった、ショットガンは弾ごとに`DamagedEvent`が来る、という報告があります。まだ確認していません。

### 9. 「体力が一定以下の攻撃者はダメージ増」の実装の要点

公式ドキュメントのチュートリアルの内容で、実機では見ていません。`health_adjustment_modifier`を継承して`Evaluate`をoverrideし、入力のentryを読んで出力のentryを返します。`Categories`は引き継ぎます。素通しする場合は、入力をそのまま返します。

倍率をかけるのは、次の条件が全部そろったときだけです。正負を見ないと、回復にも倍率がかかってしまいます。

- `HealthDelta`が正（ダメージ）
- `Context`と`Target`がある
- `Context`から攻撃者を割り出せる
- 攻撃者が`TargetEntity`自身ではない
- 攻撃者が今強化中

`Context` / `Target` / `Pool`は評価の間だけ入ります。`Evaluate`の中でだけ読み、メンバーに保存しないでください。

各entityのcomponentが、自分の`health_component.DamageModifiers`に同じmodifierを付けて、攻撃者側が強化中かを見るようにします。すると、攻撃者にも被害者にも同じcomponentを使い回せます。`AddModifier`と各`Subscribe`が返す`cancelable`は1つの配列に集めて、`OnEndSimulation`でまとめて`Cancel`します。

強化の切り替えは次のとおりです。

- `OnDamaged`で入れる（`IsAlive`が成り立つときだけ）。
- `OnHealed`で外す（回復量が0でない結果で、カテゴリに`healing_tag`があるときだけ）。
- `OnDied`でも外す。
- `OnBeginSimulation`では、現在値から初期状態を決める。

体力の割合は、`GetHealthPools`の全プールの`CurrentValue`と`MaxValue`を足して出します。

`Context.Instigator`は武器・罠・弾のこともあって、攻撃者本人とは限りません。次の順で探します。

1. そのentityが強化componentを持っている。
2. 持ち主を指すcomponentがあれば、その`Owner`をたどる。
3. どちらも無ければ親へ上る。

深さには上限（チュートリアルは16）を付けてください。割り出せなければ、`Participants`の先頭の、`TargetEntity`でないモノを使います。

強化分は送るentryに入れず、受ける側のmodifierが処理中にかけます。置いた罠のような離れたモノは、置いたときに持ち主を結びつけます。

検証するときは、攻撃者と被害者に1プール（現在値・最大値100）の`health_component`を付けて、基準10で当てます。攻撃者の体力が55なら16（倍率1.6）、75まで回復すれば10です。

## やってしまいがちなこと

`SendUp`の戻り値（consumed）で、ダメージが効いたと判断するのは避けましょう。プレイヤーはいつもfalseで、野生動物は不安定です。プレイヤーのプールを`GetHealthPools()[0]`で取るのも危険で、先頭はovershieldです。

参加直後や着地前のプレイヤーに送ったダメージが効かなくても、不具合と決めつけないでください。差し込んだmodifierは、効果が切れたら`cancelable.Cancel()`で外します。

配置済みentityのプールは、v44.00ではDetailsで設定できません。保存されていた値も捨てられます。

## 確認したこと
- digestの宣言・リリースノート（v44.00）: `@experimental`が外れたこと、プールをコードで設定すること、`Contributors`から`Participants`への名前の変更、3層の倍率の説明、既知の制限。
- 片側だけ確認（v43.00）: 自作entityがdamage_eventを受けて減ること、modifierの位置指定で40が15になること、Excessが1件入ること、プレイヤーの3つのプールと値。
- 実機で確認（v43.00）: プレイヤーへの`SendUp`はconsumedがfalseで、参加直後は効かないことがあること。
- 公式ドキュメント: プールを飛ばす/止める違い、`SendUp`の届き方、`IsAlive[]`の返り方、9のチュートリアル（実機では見ていません）。
- 未検証: 足した順にmodifierが評価されること、イベントとプールの層の動き、公開の検証、HUDへの反映と自作プールの追加、8の実行時の動き。

## 関連
- [WildlifeEntities](WildlifeEntities.md)
- [ApiVersionMigration](ApiVersionMigration.md)
- [01_VerseLanguage/ApiBehaviorGotchas](../01_VerseLanguage/ApiBehaviorGotchas.md)
