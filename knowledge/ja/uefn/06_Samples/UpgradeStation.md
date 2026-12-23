# ポイントを払って段階的に強化する

> 要約: 貯めたポイントで、段階ごとに値段と報酬が違う強化を順番に受けさせたいときに使います。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }

# 1 段階分の設定。上から順に強化していく
upgrade_level := class<concrete>:
    @editable
    Cost:int = 10

    @editable
    Granter:item_granter_device = item_granter_device{}

# 人ごとの進み具合
upgrade_progress := struct:
    Points:int = 0
    Level:int = 0

upgrade_station_device := class(creative_device):

    @editable
    Levels:[]upgrade_level = array{}

    @editable
    EarnTrigger:trigger_device = trigger_device{}

    @editable
    UpgradeButton:button_device = button_device{}

    @editable
    ShortageMessage:hud_message_device = hud_message_device{}

    @editable
    MaxMessage:hud_message_device = hud_message_device{}

    @editable
    PointsPerEarn:int = 10

    var Progress:[agent]upgrade_progress = map{}

    OnBegin<override>()<suspends>:void =
        EarnSubscription := EarnTrigger.TriggeredEvent.Subscribe(OnEarn)
        UpgradeSubscription := UpgradeButton.InteractedWithEvent.Subscribe(OnUpgrade)
        LeaveSubscription := GetPlayspace().PlayerRemovedEvent().Subscribe(Forget)
        defer:
            EarnSubscription.Cancel()
            UpgradeSubscription.Cancel()
            LeaveSubscription.Cancel()
        Sleep(Inf)

    GetProgress(Agent:agent)<transacts>:upgrade_progress =
        Progress[Agent] or upgrade_progress{}

    OnEarn(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Current := GetProgress(Agent)
            NewProgress := upgrade_progress:
                Points := Current.Points + PointsPerEarn
                Level := Current.Level
            if (set Progress[Agent] = NewProgress) {}

    OnUpgrade(Agent:agent):void =
        Current := GetProgress(Agent)
        if (Next := Levels[Current.Level]):
            if (TryLevelUp[Agent, Next.Cost]):
                Next.Granter.GrantItem(Agent)
            else:
                ShortageMessage.Show(Agent)
        else:
            MaxMessage.Show(Agent)

    # 足りるときだけ、ポイントを払って段階を 1 つ上げる
    TryLevelUp(Agent:agent, Cost:int)<decides><transacts>:void =
        Current := GetProgress(Agent)
        Current.Points >= Cost
        NewProgress := upgrade_progress:
            Points := Current.Points - Cost
            Level := Current.Level + 1
        set Progress[Agent] = NewProgress

    Forget(Leaving:player):void =
        var Rest:[agent]upgrade_progress = map{}
        for (Agent -> Value : Progress, Agent <> Leaving):
            if (set Rest[Agent] = Value) {}
        set Progress = Rest
```

## 全体の流れ
1. `EarnTrigger`が反応するたびに、その人のポイントを足します。
2. ボタンが押されたら、今の段階を番号にして`Levels`から次の設定を取り出します。
3. 取り出せなければ最大、取り出せれば`TryLevelUp`でポイントを払います。
4. 払えた場合だけ`Granter`で渡し、足りなければ不足を知らせます。

段階ごとの違い（値段と報酬）はエディタの配列に、進み具合は人ごとのmapに分けています。コードは「次の1段」しか扱わないので、段階を何段に増やしても処理は同じです。

## 解説
### 今の段階を、そのまま次の設定の添字にする
```verse
# 断片
        Current := GetProgress(Agent)
        if (Next := Levels[Current.Level]):
```
`Level`は「済んだ段数」です。0なら`Levels[0]`が次の段になり、全部終えると添字が範囲外になって`Levels[...]`が失敗します。配列のアクセスが失敗する式なので、最大かどうかの比較を別に書く必要がありません（[array](../../verse-language/array.md)）。

### ポイントと段階は、1つのstructにする
```verse
# 断片
upgrade_progress := struct:
    Points:int = 0
    Level:int = 0
```
この2つは必ず一緒に変わります（払うと段階が上がる）。1つの値にしてmapへ1回で書けば、片方だけ更新された状態ができません。`struct`は値なので、取り出した`Current`はコピーです。変えるには新しい値を作って`set Progress[Agent]`で戻します（[struct](../../verse-language/struct.md)）。

### 初めての人の値は、取り出す関数で決める
```verse
# 断片
    GetProgress(Agent:agent)<transacts>:upgrade_progress =
        Progress[Agent] or upgrade_progress{}
```
行が無い人には、全部既定値の`upgrade_progress{}`を返します。稼ぐときも払うときも、同じ初期値から始まります。

### 最大と不足は、別のelseに分ける
```verse
# 断片
        if (Next := Levels[Current.Level]):
            if (TryLevelUp[Agent, Next.Cost]):
                Next.Granter.GrantItem(Agent)
            else:
                ShortageMessage.Show(Agent)
        else:
            MaxMessage.Show(Agent)
```
`if (Next := …, TryLevelUp[…]):`とまとめると書くのは短くなりますが、`else`が1つになり、最大なのか不足なのかが分かりません。出すメッセージが違うのでネストします。`GrantItem`を本体に置いているのは、条件の中には巻き戻せない呼び出しを書けないためです。

### 払うと上がるは、失敗する関数の中で1組にする
```verse
# 断片
    TryLevelUp(Agent:agent, Cost:int)<decides><transacts>:void =
        Current := GetProgress(Agent)
        Current.Points >= Cost
```
足りなければ比較の行で失敗し、書き込みまで進みません。最後の`set Progress[Agent] = NewProgress`は失敗する可能性がある式ですが、`<decides>`の本体はもともと失敗コンテキストなので、`if`で包まずに書けます。呼ぶ側の条件の後ろに何かを足して失敗させた場合も、支払いと段階は一緒に戻ります（[decides](../../verse-language/decides.md)）。

### 値段を読んでから払うまで、間を空けない
`OnUpgrade`は`<suspends>`ではないので、途中で待つことがありません。`Next`を読んだ段階と、`TryLevelUp`が上げる段階がずれないのはそのためです。演出の`Sleep`を間に入れる形に変えるなら、待っている間にもう1回押される前提で、段階を取り直すか、処理中の人を覚えて断る必要があります（[ConcurrencyRules](../01_VerseLanguage/ConcurrencyRules.md)）。

## 置き方
1. `upgrade_station_device`をレベルに置きます。
2. `EarnTrigger`にポイントが増えるきっかけのtrigger_device、`UpgradeButton`にbutton_deviceを入れます。
3. `Levels`に段階の数だけ要素を足し、`Cost`と`Granter`（その段階の武器などを登録）を設定します。
4. `ShortageMessage`と`MaxMessage`にhud_message_deviceを入れます。
5. `PointsPerEarn`を設定します。

## 「こうしたい」のとき
### 次の値段を見せたい
ボタンの表示を人ごとに変えるより、押したときにメッセージを出すのが簡単です。

```verse
# 断片（OnUpgrade の不足の側で）
Print("必要: {Next.Cost} / 所持: {Current.Points}")
```

`Print`は確認用なので、本番ではUIやメッセージの仕掛けに置き換えてください。

### 段階を次の回も残したい
`upgrade_progress`を`class<final><persistable>`にして、`weak_map(player, upgrade_progress)`に保存します。キーは`player[Agent]`で取り、`Forget`は消します（保存用の`weak_map`は列挙も丸ごとの置き換えもできません）。退出の確認を含む入口は[SaveDataPatterns](../01_VerseLanguage/SaveDataPatterns.md)の形が使えます。

## 気をつけること
- granterがアイテムを置き換えるのか追加するのかは、granterの設定しだいです。前の段階の物が残る点は、UEFNで確かめてください。
- 倒されてアイテムを失った場合、このコードは渡し直しません。必要なら復活のタイミングで、最後に受けた段階の`Levels[Current.Level - 1]`の`Granter`を呼びます（`Levels[Current.Level]`は次の段階です）。
- ポイントと段階はセッションの間だけです。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルと断片のコード。
- 未検証: UEFN での動き。

## 関連
- [コインで買う](ItemShop.md)
- [配列とmapの扱い](../01_VerseLanguage/MutabilityAndContainers.md)
- [退出時の後片付け](../04_Gameplay_Platform/PlayerLeaveCleanup.md)
