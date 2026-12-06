# ヘルスパイプライン（health_component・damage_event・modifier）

> 要約: `/UnrealEngine.com/HealthPipeline` で、自作 entity に体力を持たせる、ダメージ・回復を送る、軽減や倍率を差し込む、死亡を拾うときに読む。v44.00 で `@experimental` が外れ（公開できる）、プールはコードでしか設定できなくなった。プレイヤーのキャラクター entity と野生動物での違いもここ。
> 対象: UEFN v44.00 ／ 確かさ: v44.00 の digest の宣言とリリースノートが中心。v43.00 で実機確認した項目は版を付けた

## 問題 / 背景
- 体力の仕組みは Scene Graph の component とイベント。`health_component` がプール（`health_pool_entry`）の並びを持ち、`damage_event` / `healing_event` を scene_event として受けて処理する。
- v44.00 で HealthPipeline 一式（`health_component`、`damage_event`、`healing_event`、`fort_health` / `fort_shield` / `fort_overshield` など）から `@experimental` が外れた（digest の宣言）。v44.00 のリリースノートでは正式版で、島を公開できる。実際の公開検証は未検証。
- **v44.00 でプールは Details パネルや archetype では設定できなくなった**。`health_component.HealthPools`（`@editable` var）は削除され、`GetHealthPools` / `GetHealthPool` / `AddHealthPool` / `RemoveHealthPool` のコードで設定する。**配置済みの entity に保存されていたプールの値は捨てられる**（v44.00 のリリースノート）。
- ダメージが効いたかどうかを `SendUp` の戻り値（consumed）で判断すると、プレイヤーと野生動物では外れる。
- プレイヤーのキャラクター entity にも `health_component` が付いている。ただし参加直後は damage_event が効かないことがある。

## 解決策

### 1. 自作 entity に体力を持たせる
- `health_component` を entity に付け、`AddHealthPool` でプールを足す（後ろに足され、適用は並び順）。プールはタグ（`health_pool_tag` の派生）で見分ける。外すのは `RemoveHealthPool(Pool)`（`health_pool_entry` は `<unique>` なので、足したインスタンスを渡す）。
- レベルに置いた entity の体力も、Details で入れるのではなく、component の `OnBeginSimulation` などでコードから足す。v43.12 までに Details で入れていたプールは v44.00 で消えるので、作り直す。
- これで damage_event / healing_event を受けられる（片側だけ確認（v43.00））。

呼び出し側（component の `OnBeginSimulation`）が `MakeTarget` を呼び、返った `health_component` を使う（型チェック済み・v44.00）。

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
- プールを選ぶときは `GetHealthPools()[0]` ではなく `GetHealthPool[target_hp_tag]`（`<decides>`）で取る（[01_VerseLanguage/ApiBehaviorGotchas](../01_VerseLanguage/ApiBehaviorGotchas.md) の 7c）。

### 2. ダメージ・回復は scene_event を作って SendUp する
- 送る側がイベントを作り、相手の entity の `SendUp` で届ける。最初に当たった `health_component` が処理し、イベントの `Result` に結果が入る。
- 自作 entity では `SendUp` が true（consumed）を返し、プールが減る（片側だけ確認（v43.00））。回復は `healing_event` で同じ形。

呼び出し側は、結果を受け取って画面やログに使う（型チェック済み・v44.00）。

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
- 誰が与えたかは `health_adjustment_context{Instigator := option{AttackerEntity}}` で渡す（`Instigator` は `?entity`）。関わった entity は `Participants:[]entity`（v43.12 までの `Contributors` から名前が変わった。v44.00 の digest）。

### 3. 軽減・倍率は modifier を AddModifier で差し込む
- `health_adjustment_modifier` を継承して `Evaluate` を override する。`health_component.DamageModifiers.AddModifier(Modifier)` で差し込むと、戻り値の `cancelable` で外せる。
- `AddModifier` は引数 1 つで、**スタックの末尾に足す**（足した順に評価される）。v43.00 では `AddModifier(Modifier, Position)` で位置を指定でき、「x0.5（位置 1）」→「-5（位置 2）」で 40 ダメージが 15 になった（片側だけ確認（v43.00））。v44.00 では順番を足す順で決める。足した順の評価は digest の説明に基づき、実機では未検証。
- `OnDamaged` に届く `health_adjustment_result.Results` は modifier を適用した後の値。

差し込んだ `cancelable` を覚えておき、効果が切れたら外す（型チェック済み・v44.00）。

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
- modifier の層は「イベントの `Modifiers`」「プールの `DamageModifiers`」「component の `DamageModifiers`」の 3 つ。層の中では modifier が順につながり、層ごとの出力を 1 つの倍率（出力 ÷ 入力）にして、3 層の倍率を掛け合わせる。どれかの層が 0 ならその entry は無効、負なら向きが反転する（v44.00 の digest の説明）。実機で確かめたのは component の層だけ。
- プールに入りきらなかった分は倍率で割り戻して次のプールへ進み、そこで層の倍率をもう一度掛ける。全プールを通っても残った分が `Result.Excess`。
- `health_adjustment_modifier` は `PreEvaluate` / `PostEvaluate` で、評価中の `Context` / `Target` / `Pool` を受け取れる（`<protected>` の var）。

### 4. 死亡と Excess
- プールが尽きると `IsAlive[]` が失敗し、`OnDied` が届く。プールに入りきらなかった分は `Result.Excess` に入る（500 ダメージで Excess 1 件。片側だけ確認（v43.00））。
- `OnDied` は `listenable(tuple())` なので、ハンドラは `(:tuple()):void` で受ける。

購読は `cancelable` を保持して、終了時に解除する（型チェック済み・v44.00）。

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

    OnTargetDied(:tuple()):void =
        Print("Broken")
```

### 5. プレイヤーのキャラクター entity
- `fort_character.GetEntity[]` の entity に `health_component` がある（片側だけ確認（v43.00））。プールは 3 つで、`GetHealthPools()` の順は overshield → shield → health。
  - `fort_overshield` 0/0、`fort_shield` 0/100、`fort_health` 100/100。値は `fort_character.GetHealth()` / `GetShield()` と一致した。
  - 取り出しは `/Fortnite.com/FortHealthPipeline` のタグで `GetHealthPool[fort_health_tag]` などとする。先頭はシールドではなく overshield なので、添字で取らない。
- プレイヤーに damage_event を `SendUp` したときは、**consumed がいつも false**（効いても false）。
  - 参加から十数秒たった後や送り直しで再開した後は、体力が減った（v43.00）。
  - 開始の約 6 秒後に送ったときは減らなかった（v43.00）。`fort_character.Damage` も参加直後は効かないので、スポーン保護とみられる。原因がスポーン保護かどうかは未検証。
  - 効いたかは `GetHealth()` の前後差で見る。開始直後に当てる処理は、着地と数秒の待ちを入れてから送る。
- プールの値を書き換えたときに HUD へ反映されるか、プレイヤーに自作プールを足せるかは未検証（v43.00 時点。v44.00 でも未検証）。
- 既知の制限（v44.00 のリリースノート）: NPC テンプレート以外の entity では Fortnite の体力（`fort_health` など）が効かない。一部の武器は entity にダメージを与えない。継続ダメージ（DoT）は入ったときに 1 回だけ当たる。

### 6. 野生動物
- 野生動物（`wildlife_template` の派生）は `HealthComponent` に health プールを 1 つ持つ（[WildlifeEntities](WildlifeEntities.md)）。
- damage_event を `SendDown` で送ると、consumed が false なのに体力が減った回と、true なのに減らなかった回があった。consumed は当てにならない。プールの `CurrentValue` の前後差で見る。
- 既知の制限（v44.00 のリリースノート）: 野生動物では `AddHealthPool` / `RemoveHealthPool` が効かず、シールドがダメージを吸収しない。野生動物の体力はプールの値を読むだけにする。

### 7. 公開
- v44.00 で `@experimental` が外れた（digest の宣言）ので、公開をブロックする理由は無くなった（v44.00 のリリースノートでも公開可）。実際の公開検証は未検証。
- v43.x で「公開する島では体力を自前の値で持つ」代替を作っていた場合、v44.00 では HealthPipeline へ寄せられる。ただし上の既知の制限（野生動物・DoT・一部の武器）に当たる所は代替を残す。

## アンチパターン
- `SendUp` の戻り値（consumed）でダメージが効いたと判断する（プレイヤーはいつも false、野生動物は不安定）。
- プレイヤーのプールを `GetHealthPools()[0]` で取る（先頭は overshield）。
- 参加直後・着地前のプレイヤーにダメージを送り、効かなかったのを不具合と決めつける。
- modifier を差し込みっぱなしにする（効果が切れたら `cancelable.Cancel()`）。
- 配置済み entity のプールを Details で設定する（v44.00 では設定できず、保存されていた値も捨てられる）。

## 関連
- [WildlifeEntities](WildlifeEntities.md)
- [ApiVersionMigration](ApiVersionMigration.md)
- [01_VerseLanguage/ApiBehaviorGotchas](../01_VerseLanguage/ApiBehaviorGotchas.md)
