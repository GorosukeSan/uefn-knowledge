# 触れた所から復帰する（チェックポイント）

> 要約: アスレチックコースで、倒れたら最後に進んだ区間から再開させたいときに使います。前の区間に戻って触れても、復帰する場所は戻りません。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

# 区間 1 つ分の設定
checkpoint_stage := class<concrete>:
    @editable
    Trigger:trigger_device = trigger_device{}

    @editable
    Checkpoint:player_checkpoint_device = player_checkpoint_device{}

# 何番目の区間に触れたかを本体へ伝える係
stage_listener := class:
    Owner:checkpoint_respawn_device
    Index:int

    OnTriggered(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?, Player := player[Agent]):
            Owner.Reach(Player, Index)

checkpoint_respawn_device := class(creative_device):
    # コースの順に並べる
    @editable
    Stages:[]checkpoint_stage = array{}

    # 人ごとの、いちばん先まで進んだ区間の番号
    var Progress:[player]int = map{}
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        for (Index -> Stage : Stages):
            Listener := stage_listener{Owner := Self, Index := Index}
            set Subscriptions += array{Stage.Trigger.TriggeredEvent.Subscribe(Listener.OnTriggered)}
        set Subscriptions += array{GetPlayspace().PlayerRemovedEvent().Subscribe(Forget)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    Reach(Player:player, Index:int):void =
        Best := Progress[Player] or -1
        # 手前の区間に戻って触れても、復帰する場所は戻さない
        if (Index > Best, Stage := Stages[Index], set Progress[Player] = Index):
            Stage.Checkpoint.Register(Player)
            Print("checkpoint {Index + 1}")

    Forget(Player:player):void =
        var Kept:[player]int = map{}
        for (Key -> Value : Progress, Key <> Player):
            if (set Kept[Key] = Value) {}
        set Progress = Kept
```

## 全体の流れ
1. 開始時に、区間ごとのトリガーを「何番目か」を持たせた`stage_listener`で購読します。
2. 触れられたら、`agent`を`player`にして`Reach`へ渡します。
3. `Reach`は今までより先の区間のときだけ番号を覚え、`Register`で復帰する場所を登録します。
4. 抜けた人の記録は`Forget`で消します。

「どのトリガーから来たか」を知る所と、「進んだかどうか」を決める所を分けています。前者は配線、後者はコースの決まりです。順番の決め方を変えたいときは`Reach`だけを直せば済みます。

## 解説
### 区間の番号はlistenerに持たせる
```verse
# 断片
stage_listener := class:
    Owner:checkpoint_respawn_device
    Index:int
```
`TriggeredEvent`がハンドラに渡すのは`?agent`だけで、どのトリガーから来たかは分かりません。そこで区間の数だけ小さなobjectを作り、番号を持たせてそのメソッドを購読しています。区間ごとのハンドラを手で書き並べる必要がなく、`Stages`の要素を増やすだけでコースを延ばせます。

戻り値の`cancelable`は配列に持っておき、`OnEnd`で解除します（[購読の寿命](../01_VerseLanguage/SubscriptionLifecycle.md)）。

### 「未登録」は-1にそろえる
`Best := Progress[Player] or -1`は、mapに無いときの値を-1にしています。最初の区間の番号は0なので、初めて触れた人も「今より先」の1本の比較で通ります。「まだ無い場合」の分岐を別に書かずに済むわけです（[or](../../verse-language/or.md)）。

### 比べる・引く・覚えるを1つのifに並べる
```verse
# 断片
        if (Index > Best, Stage := Stages[Index], set Progress[Player] = Index):
            Stage.Checkpoint.Register(Player)
```
3つのどれが外れても「何もしない」で同じなので、段を重ねずに1つにまとめています。条件は左から調べるため、引き返して古いトリガーを踏んだだけなら最初の比較で終わり、書き換えには進みません。`set`はいちばん後ろなので、区間を取り出せなかったときに番号だけ進むこともありません。後ろに条件を足しても、そこで失敗すれば`set`は巻き戻ります（[if](../../verse-language/if.md)）。

一方、`Register`は条件に並べられません。効果指定の無い関数は巻き戻せないため、失敗コンテキストでは呼べないからです。調べて確定させる所までを条件、デバイスを動かす所を本体、と分かれます。

### 抜けた人は、残す物でmapを作り直す
```verse
# 断片
        var Kept:[player]int = map{}
        for (Key -> Value : Progress, Key <> Player):
            if (set Kept[Key] = Value) {}
        set Progress = Kept
```
ここで使えるmapには、キーを1つ消す書き方がありません。残すキーだけを新しいmapに入れて、丸ごと差し替えます（[map](../../verse-language/map.md)）。

`Key <> Player`は`for`の条件に置いています。外れた要素にすることが何も無いからです。mapへの`set`は失敗しうる式なので、本体で`if`に包みます。条件は選ぶだけ、書き換えは本体、という分け方です。

### 人を鍵にする
記録の鍵は`player`で、キャラクターではありません。復帰するとキャラクターのentityは別の物に替わりますが、`player`は同じままなので、倒れた後も続きの区間から数えられます（[PlayerEntity](../02_SceneGraphDesign/PlayerEntity.md)）。セーブはしていないため、記録はそのセッションの中だけです。

## 置き方

1. このコードのcreative_deviceをレベルに置きます。
2. 区間ごとに、trigger_deviceと、復帰させたい場所のplayer_checkpoint_deviceを置きます。
3. `Stages`に区間の数だけ要素を足し、`Trigger`と`Checkpoint`をコースの順に入れます。
4. チェックポイントのデバイス自身が触れただけで登録される設定になっている場合は、順番の判定が効かなくなるので、エディタで切るか、直接踏めない置き方にします。

## 「こうしたい」のとき

### 戻ったら復帰する場所も戻したい

`Index > Best`を`Index <> Best`に変えると、最後に触れた区間が復帰する場所になります。

```verse
# 断片
if (Index <> Best, Stage := Stages[Index], set Progress[Player] = Index):
    Stage.Checkpoint.Register(Player)
```

### 1区間ずつ順番に通らせたい

次の番号だけを受け付けると、近道で先の区間を踏んでも登録されません。

```verse
# 断片
if (Index = Best + 1, Stage := Stages[Index], set Progress[Player] = Index):
    Stage.Checkpoint.Register(Player)
```

### 倒さずに、落ちたらすぐ戻したい

倒れる前に位置を移す形は[FallReset](FallReset.md)を使ってください。

## 気をつけること

- `Register`は、デバイスの設定によってはインベントリを消します。武器やアイテムを持たせる島では、設定を確かめてください。
- 同じ人を2回`Register`すると、`GetRegisteredAgents`に2回入ることがあります。人数を数える用途には使わないでください。
- デバイスが無効の間の`Register`は無視されます（[Register](../../verse-api/Fortnite/player_checkpoint_device/Register.md)）。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルのコード。
- 未検証: UEFN での動き。

## 関連
[Register](../../verse-api/Fortnite/player_checkpoint_device/Register.md) ／ [FallReset](FallReset.md) ／ [TeleportGate](TeleportGate.md)
