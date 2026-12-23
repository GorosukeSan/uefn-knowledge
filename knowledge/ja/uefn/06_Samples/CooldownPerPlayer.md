# ボタンを押した人ごとに待ち時間を付ける

> 要約: 「回復は1人10秒に1回」のように、ほかの人を待たせずに、押した本人だけを待たせたいときに使います。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# interactable_component と同じ entity に付ける。人ごとに待ち時間を持つ
cooldown_component := class<final_super>(component):

    @editable
    CooldownSeconds:float = 10.0

    # 待ちが明けた人の操作だけがここに流れる
    GrantedSignal:event(agent) = event(agent){}

    var ReadyTimes:[player]float = map{}
    var Subscriptions:[]cancelable = array{}

    # 受ける側に見せるのは、待つことだけができる形
    GrantedEvent<public>():listenable(agent) =
        GrantedSignal

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Interactable := Entity.GetComponent[interactable_component]):
            set Subscriptions += array{Interactable.SucceededEvent.Subscribe(OnInteracted)}
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions += array{Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set ReadyTimes = map{}
        (super:)OnEndSimulation()

    OnInteracted(Agent:agent):void =
        if (Player := player[Agent]):
            Now := GetSimulationElapsedTime()
            if (ReadyTime := ReadyTimes[Player], Now < ReadyTime):
                Print("あと {ReadyTime - Now} 秒")
            else:
                if (set ReadyTimes[Player] = Now + CooldownSeconds):
                    GrantedSignal.Signal(Agent)

    OnPlayerRemoved(Player:player):void =
        var Kept:[player]float = map{}
        for (Key -> Value : ReadyTimes, Key <> Player):
            if (set Kept[Key] = Value) {}
        set ReadyTimes = Kept
```

## 全体の流れ
1. 開始時に、同じentityのinteractable_componentの成功と、プレイヤーの退出を購読します。
2. 操作が成功したら`OnInteracted`が、その人の「次に使える時刻」と今の時刻を比べます。
3. 時刻が来ていなければ残り秒数を出し、来ていれば次の時刻を書いて`GrantedEvent`で知らせます。
4. 抜けた人の記録は`OnPlayerRemoved`で消します。

このcomponentが決めるのは「今使ってよいか」だけで、使った結果は`GrantedEvent`を受ける側に任せています。回復でも宝箱でも、待ち時間の決まりは同じだからです。

## 解説
### 待ち時間は、playerを鍵にしたmapで持つ
```verse
# 断片
    var ReadyTimes:[player]float = map{}
```
変数1つに持つと、誰かが使うたびに全員が待つことになります。鍵を`player`にすれば人ごとに分かれ、復帰して体が替わっても記録は残るので、倒されて待ち時間を消すこともできません。

一方、イベントが渡してくるのは`agent`で、NPCも含みます。`player[Agent]`は失敗する型変換なので、`if`で受けて、プレイヤーでない相手はそこで終わりにしています。

### タイマーを回さず、次に使える時刻を持つ
人数分のタイマーを`spawn`すると、退出や終了のときに止める仕組みが人数分要ります。時刻を1つ覚えておけば、待っている間に動く処理は何もなく、残り秒数も引き算で出せます。

「使えるようになった瞬間に何かしたい」（表示を光らせるなど）という場合は、時刻の比較だけでは足りないので、待つ処理が必要です。

### 「記録があって、まだ早い」だけを先に分ける
```verse
# 断片
            if (ReadyTime := ReadyTimes[Player], Now < ReadyTime):
                Print("あと {ReadyTime - Now} 秒")
            else:
```
`ReadyTimes[Player]`は、まだ一度も使っていない人では失敗します。「記録が無い」と「待ちが明けた」はどちらも使ってよい場面なので、2つの条件を1つの`if`に並べて、同じ`else`に流しています。分けて書くと、付与の処理が2か所に要ります。

逆に書いて「使える条件」を先にすると、記録が無い場合のために`or`が必要になります。外れてほしい方を条件にした方が素直です。

### 記録を書けたときだけ知らせる
```verse
# 断片
                if (set ReadyTimes[Player] = Now + CooldownSeconds):
                    GrantedSignal.Signal(Agent)
```
mapへの`set`は失敗コンテキストにしか書けないので、`if`が要ります（[map](../../verse-language/map.md)）。

順番は、記録してから通知です。`Signal`で受け取った側の処理が走ったときには、もう待ち時間が始まっています。先に通知すると、受けた側からもう一度ここへ来た場合に、待ち時間を素通りします。

### プレイヤーかどうかは、外側のifに分ける
`if (Player := player[Agent], ReadyTime := ReadyTimes[Player], Now < ReadyTime):`とまとめると、プレイヤーでない相手まで`else`、つまり「使ってよい」側へ進みます。そのうえ条件で束縛した`Player`は`else`では使えないので、記録も書けません（V3506）。`else`を「待ちが明けた人」だけに対応させるために、外側と内側を分けています。

### 退出した人は、残す分で作り直して消す
```verse
# 断片
        for (Key -> Value : ReadyTimes, Key <> Player):
            if (set Kept[Key] = Value) {}
```
抜ける人は`for`の条件で飛ばします。外れた人には何もすることが無いので、本体で`if`に分ける必要はありません。条件は選ぶだけ、mapへの書き込みは本体、という分け方です。

放っておいても動きは変わりませんが、出入りが多い島では使われない記録が増え続けます。

### 購読は終了時に外し、外へはlistenableで渡す
2つの購読の`cancelable`は配列に集め、`OnEndSimulation`で解除します（[購読の寿命](../01_VerseLanguage/SubscriptionLifecycle.md)）。外へ見せる`GrantedEvent`は`listenable`なので、受ける側から勝手に`Signal`されません。通知はためておかれないので、受ける側がAwaitしていない間の通知は失われます（[eventとtask](../01_VerseLanguage/EventAndTaskSemantics.md)）。

## 置き方
1. 押される物のentityに、basic_interactable_componentを付けます。
2. 同じentityにcooldown_componentを付けて、CooldownSecondsに秒数を入れます。
3. 回復などの中身は、GrantedEventを受け取る別のcomponentに書きます（下の例）。

## 「こうしたい」のとき
### 実際の効果をつなぎたい
```verse
# 断片: GrantedEvent を受け取る側（同じ entity の別の component）
    OnSimulate<override>()<suspends>:void =
        if (Cooldown := Entity.GetComponent[cooldown_component]):
            loop:
                Agent := Cooldown.GrantedEvent().Await()
                Print("ごほうびを渡す")
```
待ち時間の管理と、渡すものを分けておくと、同じcooldown_componentを宝箱にも回復にも使い回せます。このloopの中でSleepすると、その間に来た人の分を取りこぼします。時間のかかる演出は、別の関数に分けてspawnしてください。

### 全員で1つの待ち時間にしたい
```verse
# 断片: 全員で 1 つの待ち時間にする
    var ReadyTime:float = 0.0

    OnInteracted(Agent:agent):void =
        Now := GetSimulationElapsedTime()
        if (Now >= ReadyTime):
            set ReadyTime = Now + CooldownSeconds
            GrantedSignal.Signal(Agent)
```
大砲のように「誰かが使ったら、しばらく誰も使えない」場合はこちらです。人ごとのmapと退出の処理はいらなくなります。

### コードを書かずに済ませたい
basic_interactable_componentにはCooldownPerAgentという項目があります。待たせるだけなら、そこにDurationを入れる方法もあります。詳しくは[interactable_cooldown_per_agent](../../verse-api/Verse/interactable_cooldown_per_agent/README.md)を参照してください。

## 気をつけること
このサンプルの残り秒数はログに出すだけです。画面に出したい場合は、表示の処理に差し替えてください。

時刻はシミュレーション開始からの秒数（GetSimulationElapsedTime）なので、島を開き直すと最初からになります。「1日1回」のような制限には使えません。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルのコード。
- 未検証: UEFN での動きと、断片のコード。

## 関連
- [interactable_component](../../verse-api/Verse/interactable_component/README.md)
- [購読と cancelable](../02_SceneGraphDesign/SubscriptionAndCancelables.md)
