# トランザクションによる一括更新（消費と付与をまとめて確定）

> 要約: 代金だけ取られてアイテムが届かない、片方だけ保存された、ということが起きないように、支払いと付与をまとめて確定する書き方を紹介します。
> 対象: UEFN v43.00

## 途中で失敗すると困ること

ショップで「コストは消費したのに、付与に失敗した」となると、プレイヤーはお金だけ失ってしまいます。返金する処理を手で書くこともできますが、書き忘れや漏れが起きやすいです。

Verseには、失敗したら書き換えをロールバックするトランザクションがあります。ただし、戻せるのは`<transacts>`の操作だけです。

戻せないno_rollbackな操作には、一部の通貨消費API、引数付きの`<localizes>`メッセージ生成、デバイスのActivate類などがあります。これらは失敗コンテキストの中では呼べず、3512になります。

消費と付与をまとめて確定する書き方は、このページにまとめています。[02_SceneGraphDesign/SceneGraphItemPatterns](../02_SceneGraphDesign/SceneGraphItemPatterns.md)の5には、アイテムならではの注意だけを書いています。

## まとめて確定する書き方

### 1. 全部`<transacts>`なら`<decides><transacts>`関数に並べる

インベントリのRemoveItem / SetStackSize / AddItemDistributeなどは`<transacts>`です。そのため、消費と付与を1つの`<decides><transacts>`関数に並べて、失敗コンテキストで呼ぶだけで大丈夫です。

#### 全部成功したときだけ確定する場合

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Itemization }

# 交換所の component。購入ボタンを押したときの処理から Buy を呼ぶ
shop_component<public> := class<final_super>(component):

    # 代金のアイテムを全部外す。1 つでも外せなければ関数ごと失敗する
    ConsumeCostItems<private>(Inv:inventory_component, CostItems:[]entity)<decides><transacts>:void =
        for (Item : CostItems):
            Inv.RemoveItem(Item).GetSuccess[]     # result 型を、エラーなら失敗する式に変える

    # 入れ替える物があれば外し、新しいアイテムを入れる
    SwapAndAdd<private>(Inv:inventory_component, Swap:?entity, NewItem:entity)<decides><transacts>:void =
        if (Target := Swap?):
            Inv.RemoveItem(Target).GetSuccess[]
        Inv.AddItemDistribute(NewItem).GetSuccess[]

    # 支払いと付与を 1 つにまとめる。どこかで失敗すれば支払いも取り消される
    TradeCost<private>(Inv:inventory_component, CostItems:[]entity, Swap:?entity, NewItem:entity)<decides><transacts>:void =
        ConsumeCostItems[Inv, CostItems]
        SwapAndAdd[Inv, Swap, NewItem]

    # 呼び出し側: 失敗コンテキスト（if の条件）で呼び、結果で表示を分ける
    Buy<public>(Inv:inventory_component, Costs:[]entity, Swap:?entity, NewItem:entity):void =
        if (TradeCost[Inv, Costs, Swap, NewItem]):
            Print("購入した")
        else:
            Print("購入できなかった")
```

BuyはTradeCostをifの条件で呼んでいます。もし付与に失敗したら、先に外した代金のアイテムも自動で元に戻ります。先に消費するので、支払いで空いた枠にそのまま付与できるのも嬉しいところです。

インベントリのAPIはresult型を返すので、`R.GetSuccess[]`のように書くと「エラーなら失敗」の式にできます。`not R.GetError[]`のような二重否定は読みにくいので避けましょう。

### 2. no_rollbackが混ざるなら「事前確認 → 消費 → 失敗なら返却」を手で書く

通貨の消費がno_rollbackだった場合は、自動では戻りません。先に付与できるかを確認して、それから消費します。それでも付与に失敗したら返却する、という後始末を自分で書いてあげましょう。

### 3. 永続データは「1回の書き込み」にまとめる

コインを減らすのと解放フラグを立てるのを、別々に保存しないでください。新しいセーブレコードに両方を入れて、`set SaveData[Player] = NewData`を1回だけ行います（[セーブデータ（persistable）の読み書きとスキーマ変更](SaveDataPatterns.md)）。

購入のあとの自動装備などが失敗しても、購入自体は取り消さないようにします。「購入済み・装備は失敗」のような値を持つenumで結果を表すと分かりやすいです。

### 4. 失敗すると`set`も取り消される

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

# 所持金を持つ class。購入の処理から TryPay を if の条件で呼ぶ
wallet<public> := class:
    var Gold<public>:int = 0

    # 先に引いてから残高を確かめる
    TryPay<public>(Cost:int)<decides><transacts>:void =
        set Gold -= Cost
        Gold >= 0                # 失敗すると上の減算も取り消される

    # 呼び出し側: 成功したときだけ減算が残る
    BuyPotion<public>():void =
        if (TryPay[50]):
            Print("買えた（残り {Gold}）")
        else:
            Print("お金が足りない（所持 {Gold}）")
```

TryPayは、先にGoldを引いてから、残高が0以上かを確認しています。足りなければ関数が失敗するので、引き算もなかったことになります。`<decides><transacts>`の中の`set`は、失敗すればすべて取り消されるため、手で戻す処理は要りません。

逆に、試行回数のカウンタのような「失敗しても残したい記録」は、失敗コンテキストの中に置くと一緒に消えてしまいます（[失敗コンテキストでのロールバック](FailableRollback.md)）。

失敗コンテキストの中から呼ぶ関数で`set`を使うには、`<transacts>`が必要です。指定子を付けない関数はno_rollbackになり、失敗コンテキストから呼べません。状態を書き換える関数には`<transacts>`を明示してください（[エフェクト指定子とno_rollback](EffectSpecifiersAndNoRollback.md)の6）。

SubscribeとCancelもトランザクションの対象です。eventやproxy_listenable、デバイスのイベントのSubscribeがこれに当たります。`subscribable.Subscribe`も`cancelable.Cancel`も`<transacts>`なので、失敗コンテキストの中で呼べて、失敗すればロールバックされます。v44.10のセッションでは、失敗した条件の中のSubscribeは登録されず、失敗した条件の中のCancelはサブスクライブが残ったままでした。読みやすさを考えると、サブスクライブとcancelableの保存は失敗コンテキストの外で行う方がオススメです。

## やってしまいがちな書き方

消費と付与を別々の`if`で行って、付与に失敗したら手で戻す形は、戻し忘れや二重付与の原因になります。また、no_rollbackな操作を`<decides><transacts>`関数に入れようとすると、3512でビルドが通りません。

## 関連
- [失敗コンテキストでのロールバック](FailableRollback.md)
- [セーブデータ（persistable）の読み書きとスキーマ変更](SaveDataPatterns.md)
- [エフェクト指定子とno_rollback](EffectSpecifiersAndNoRollback.md)
- [Subscribeのcancelable管理](SubscriptionLifecycle.md)
- [`SceneGraphItemPatterns.md`](../02_SceneGraphDesign/SceneGraphItemPatterns.md)
