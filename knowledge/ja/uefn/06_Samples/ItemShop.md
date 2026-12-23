# コインを払ってアイテムを買う

> 要約: 貯めたコインで、ボタンを押してアイテムを買うお店を作りたいときに使います。足りないときは何も減りません。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }

coin_shop_device := class(creative_device):

    # 反応するたびにコインが増える trigger
    @editable
    EarnTrigger:trigger_device = trigger_device{}

    @editable
    BuyButton:button_device = button_device{}

    @editable
    Granter:item_granter_device = item_granter_device{}

    @editable
    BoughtMessage:hud_message_device = hud_message_device{}

    @editable
    ShortageMessage:hud_message_device = hud_message_device{}

    @editable
    CoinsPerEarn:int = 10

    @editable
    Price:int = 30

    var Coins:[agent]int = map{}

    OnBegin<override>()<suspends>:void =
        EarnSubscription := EarnTrigger.TriggeredEvent.Subscribe(OnEarn)
        BuySubscription := BuyButton.InteractedWithEvent.Subscribe(OnBuy)
        LeaveSubscription := GetPlayspace().PlayerRemovedEvent().Subscribe(Forget)
        defer:
            EarnSubscription.Cancel()
            BuySubscription.Cancel()
            LeaveSubscription.Cancel()
        Sleep(Inf)

    OnEarn(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            if (set Coins[Agent] = GetCoins(Agent) + CoinsPerEarn) {}

    OnBuy(Agent:agent):void =
        if (TrySpend[Agent, Price]):
            Granter.GrantItem(Agent)
            BoughtMessage.Show(Agent)
        else:
            ShortageMessage.Show(Agent)

    GetCoins(Agent:agent)<transacts>:int =
        Coins[Agent] or 0

    # 足りるときだけ減らす。足りなければ何も変わらない
    TrySpend(Agent:agent, Cost:int)<decides><transacts>:void =
        Current := GetCoins(Agent)
        Current >= Cost
        set Coins[Agent] = Current - Cost

    Forget(Leaving:player):void =
        var Rest:[agent]int = map{}
        for (Agent -> Count : Coins, Agent <> Leaving):
            if (set Rest[Agent] = Count) {}
        set Coins = Rest
```

## 全体の流れ
1. `OnBegin`で、稼ぐ・買う・抜けるの3つのイベントを購読して待ち続けます。
2. `EarnTrigger`が反応したら、反応させた人の残高を足します。
3. `BuyButton`が押されたら、`TrySpend`で「足りるか調べて減らす」を一度に行います。
4. 払えたらアイテムを渡し、払えなければ不足のメッセージを出します。

支払いと受け渡しを分けているのは、残高の書き換えは取り消せても、アイテムを渡す呼び出しは失敗コンテキストに入れられないからです。取り消せる処理を条件で確定させてから、取り消せない処理を行う順にしています。

## 解説
### 確認と支払いを、1つの失敗する関数にする
```verse
# 断片
    TrySpend(Agent:agent, Cost:int)<decides><transacts>:void =
        Current := GetCoins(Agent)
        Current >= Cost
        set Coins[Agent] = Current - Cost
```
`Current >= Cost`が成り立たなければ、そこで関数ごと失敗して、下の`set`には進みません。「払える」と「払った」が同じ成否になるので、呼ぶ側が確認を忘れる書き方ができなくなります。

`<decides>`で失敗にし、`<transacts>`で巻き戻せる関数にしています。この2つがそろうと、呼ぶ側の条件にほかの条件を並べたとき、後ろが失敗すれば支払いも取り消されます（[decides](../../verse-language/decides.md)）。

### 渡す処理は条件ではなく本体に置く
```verse
# 断片
        if (TrySpend[Agent, Price]):
            Granter.GrantItem(Agent)
            BoughtMessage.Show(Agent)
        else:
            ShortageMessage.Show(Agent)
```
`GrantItem`は巻き戻せない呼び出しなので、条件の中には書けません（V3512）。そのため、渡せたかどうかで支払いを戻すことはできません。`else`に来るのは`TrySpend`が失敗したときだけ、という形を保っておくと、不足のメッセージがそのまま正しい内容になります。条件を増やす場合は、理由ごとに`if`を分けます。

### 残高が無い人は0として扱う
```verse
# 断片
    GetCoins(Agent:agent)<transacts>:int =
        Coins[Agent] or 0
```
一度も稼いでいない人はmapに行がなく、`Coins[Agent]`は失敗します。既定値をここで決めておくので、稼ぐ側も払う側も「初めての人」の分岐が要りません。`<transacts>`を付けているのは、`<decides>`の`TrySpend`から呼ぶためです。指定子の無い関数は、そこから呼べません。

### 人の確認と書き込みは分けて書く
```verse
# 断片
        if (Agent := MaybeAgent?):
            if (set Coins[Agent] = GetCoins(Agent) + CoinsPerEarn) {}
```
`trigger_device`のイベントは`?agent`を渡します。人がきっかけではない反応では空なので、`?`で取り出せたときだけ先へ進みます。内側の`set`は失敗する可能性があるために`if`で受けているだけです。1つの条件にまとめても動きは同じですが、「誰か」を調べる行と書き換える行を分けた方が読めます。ボタンの`InteractedWithEvent`は`agent`を渡すので、`OnBuy`にはこの段がありません。

### Sleep(Inf)は、解除を遅らせるためにある
```verse
# 断片
        defer:
            EarnSubscription.Cancel()
            BuySubscription.Cancel()
            LeaveSubscription.Cancel()
        Sleep(Inf)
```
`defer`はブロックを抜けるときに実行されます（[defer](../../verse-language/defer.md)）。`Sleep(Inf)`が無いと、購読した直後に`OnBegin`が終わり、3つとも解除されて何も反応しない店になります。購読の行と解除の行が近くに並ぶので、足し忘れにも気付きやすい形です。Verse VMを使わないセッションでは、止められたときに関数の一番外側の`defer`が走らない場合があります（UEFNでは未確認）。確実に外したいなら、`cancelable`をclassの変数に持って`OnEnd`で解除します。

### 財布は人ごと、抜けたら行を消す
残高の鍵は`agent`なので、復帰で体が替わっても残ります。抜けた人の行は`Forget`が「残す人だけで作り直す」形で消します（[失敗式のイディオム](../01_VerseLanguage/FailableIdioms.md)）。

## 置き方
1. このコードの`coin_shop_device`をレベルに置きます。
2. `EarnTrigger`に、コインを増やすきっかけのtrigger_deviceを入れます。
3. `BuyButton`にbutton_device、`Granter`に売り物を登録したitem_granter_deviceを入れます。
4. `BoughtMessage`と`ShortageMessage`にhud_message_deviceを2つ入れ、文面はそれぞれの詳細パネルで書きます。
5. `CoinsPerEarn`と`Price`を設定します。

## 「こうしたい」のとき
### 商品を何種類も並べたい
ボタン・値段・granterの組を1つの`class<concrete>`にして、配列で持ちます。

```verse
# 断片
shop_item := class<concrete>:
    @editable
    BuyButton:button_device = button_device{}

    @editable
    Granter:item_granter_device = item_granter_device{}

    @editable
    Price:int = 30

# ここから下は coin_shop_device に足す
@editable
Items:[]shop_item = array{}

# 払えたら渡す
Sell(Buyer:agent, Item:shop_item):void =
    if (TrySpend[Buyer, Item.Price]):
        Item.Granter.GrantItem(Buyer)
```

```verse
# 断片
# 押された商品を覚えておく。商品ごとに 1 つ作る
shop_listener := class:
    Owner:coin_shop_device
    Item:shop_item

    OnPressed(Buyer:agent):void =
        Owner.Sell(Buyer, Item)

# OnBegin の defer より前に足す
ItemSubscriptions := for (Product : Items):
    Product.BuyButton.InteractedWithEvent.Subscribe(shop_listener{Owner := Self, Item := Product}.OnPressed)

# OnBegin の defer の中に足す
for (Subscription : ItemSubscriptions):
    Subscription.Cancel()
```

イベントが渡すのは押した人だけで、どの商品のボタンかは入っていません。そこで、商品を持たせた`shop_listener`を商品ごとに作り、そのメソッドを購読します。解除は、ほかの購読と同じ`defer`に足します。商品ごとに`spawn`して`Await`で待つ形でも書けますが、`spawn`したタスクは`OnBegin`が終わっても止まらないので、止める仕組みが別に要ります（[spawn](../../verse-language/spawn.md)）。

### 1人1回しか買えないようにしたい
買った人を`var Bought:[agent]logic`に覚えて、「まだ買っていない・払える・記録できた」を1つの条件に並べます。

```verse
# 断片（OnBuy の条件を差し替える）
if (not Bought[Agent]?, TrySpend[Agent, Price], set Bought[Agent] = true):
```

ここはまとめる意味がある形です。どれか1つでも失敗すれば、支払いも記録も残りません。その代わり`else`には「購入済み」と「不足」の両方が来るので、メッセージを分けたい場合は`Bought`の確認を外側の`if`にします。抜けた人の分は`Forget`で一緒に消します。

## 気をつけること
- アイテムを1つも登録していないgranterで`GrantItem`を呼んでも、何も渡りません。コインだけ減るので、登録を忘れないでください。
- 持ち物がいっぱいの場合などに、アイテムがどうなるかはUEFNで確かめてください。
- 残高はセッションの間だけです。次に遊ぶときも残したい場合は、セーブデータにします（[SaveDataPatterns](../01_VerseLanguage/SaveDataPatterns.md)）。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルと断片のコード。
- 未検証: UEFN での動き。

## 関連
- [アイテムとインベントリ](../04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)
- [失敗とロールバック](../01_VerseLanguage/FailableRollback.md)
- [段階強化](UpgradeStation.md)
