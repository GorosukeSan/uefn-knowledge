# 重みを付けてアイテムを抽選する

> 要約: ボタンを押すとアイテムがもらえて、よく出る物とめったに出ない物を分けたいときに使います。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Random }
using { /Fortnite.com/Devices }

# 抽選の候補 1 つ分。重みが大きいほど出やすい
loot_entry := class<concrete>:
    @editable
    Granter:item_granter_device = item_granter_device{}

    @editable
    Weight:int = 1

weighted_loot_device := class(creative_device):

    @editable
    Entries:[]loot_entry = array{}

    @editable
    LootButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Subscription := LootButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            Subscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if (Entry := PickEntry[]):
            Entry.Granter.GrantItem(Agent)

    # 重みの合計の中から 1 つ数を引き、その数が入る候補を返す
    # 候補が無いか、重みの合計が 0 以下なら失敗する
    PickEntry()<decides><transacts>:loot_entry =
        var Total:int = 0
        for (Entry : Entries, Entry.Weight > 0):
            set Total += Entry.Weight
        Total > 0
        var Remaining:int = GetRandomInt(1, Total)
        var Picked:?loot_entry = false
        for (Entry : Entries, Entry.Weight > 0, Remaining > 0):
            set Remaining -= Entry.Weight
            if (Remaining <= 0):
                set Picked = option{Entry}
        Picked?
```

## 全体の流れ
1. ボタンが押されたら、`PickEntry`で候補を1つ選びます。
2. `PickEntry`は、重みが1以上の候補だけで合計を出します。
3. 1から合計までの数を1つ引き、候補の重みを順に引いていって、0以下になった所が当たりです。
4. 選べたときだけ、その候補の`Granter`で渡します。

「選ぶ」と「渡す」を分けています。`PickEntry`はgranterを操作せず候補を返すだけなので、確率の決め方を変えても渡す側は変わらず、結果を画面に出すなどの追加も呼び出し側に書けます。

## 解説
### 候補1つ分を、エディタで編集できるclassにする
```verse
# 断片
loot_entry := class<concrete>:
    @editable
    Granter:item_granter_device = item_granter_device{}
```
「渡す物」と「重み」を組のまま足したり消したりできるように、1つのclassにしています（`<concrete>`は[concrete](../../verse-language/concrete.md)）。重みは百分率ではなく、ほかの候補との比です。合計を100にそろえる必要が無いので、候補を足しても、ほかの要素の数字は書き直さずに済みます。

### 「選べない」は、戻り値ではなく失敗で返す
```verse
# 断片
    PickEntry()<decides><transacts>:loot_entry =
        var Total:int = 0
```
戻り値が`loot_entry`そのものなので、呼ぶ側は`if (Entry := PickEntry[]):`と書き、選べたときだけ`Entry`を使えます。候補が空のときに渡す「仮の候補」を用意する必要がありません。`<transacts>`は、ローカルの`var`を書き換える関数を条件から呼ぶために要ります（[decides](../../verse-language/decides.md)）。

### 2つのループは、同じ条件で絞る
```verse
# 断片
        for (Entry : Entries, Entry.Weight > 0):
            set Total += Entry.Weight
        Total > 0
```
重み0以下の候補には何もしないので、条件は`for`の括弧に書きます。大事なのは、合計を出すループと引いていくループで条件をそろえることです。片方だけ外すと、負の重みが混ざったときに合計と区間が合わなくなり、出やすさがずれたり何も選ばれなかったりします。

`Total > 0`は、ここで失敗させて抜けるための行です。digestの説明では`GetRandomInt`は範囲の両端が逆でも受け付けるので、`GetRandomInt(1, 0)`はエラーで知らせてくれません（[GetRandomInt](../../verse-api/Verse/Random/GetRandomInt.md)）。

### 当たりが決まった後も、条件で通り過ぎる
```verse
# 断片
        for (Entry : Entries, Entry.Weight > 0, Remaining > 0):
            set Remaining -= Entry.Weight
            if (Remaining <= 0):
                set Picked = option{Entry}
```
重みが70・25・5で`Remaining`が80なら、70を引いて10、25を引いて0以下になり、2番目が当たりです。`for`の条件は要素ごとに調べ直されるので、本体で引いた後の`Remaining`が次の回の条件に効きます。当たりが決まった後の候補では本体が1行も動かないので、`Picked`は上書きされません。

一方、`Remaining <= 0`は本体の`if`でなければいけません。引く前ではなく、引いた後の値を見る判定だからです。引き算ごと条件に移すと、今度は外れた回の引き算が巻き戻り、いつまでも減らなくなります。

条件で外しても、残りの要素は調べられます。`for`だけを抜ける`break`は無いので、候補がとても多いときは、`return`で抜ける関数の形にします（[for](../../verse-language/for.md)）。

### optionを最後に失敗へ戻す
```verse
# 断片
        var Picked:?loot_entry = false
```
ループの途中の結果はoptionで持ち、最後の行の`Picked?`で取り出します。空なら関数が失敗するので、呼ぶ側には「中身の無いoption」が漏れません。

### 抽選は条件で、受け渡しは本体で
```verse
# 断片
        if (Entry := PickEntry[]):
            Entry.Granter.GrantItem(Agent)
```
乱数を引くまでは巻き戻せる処理で、`GrantItem`は巻き戻せない呼び出しです。条件には選ぶ処理だけを置きます。購読した`cancelable`は`defer`で解除し、`Sleep(Inf)`で`OnBegin`を終わらせないようにしています（[defer](../../verse-language/defer.md)）。

## 置き方
1. `weighted_loot_device`をレベルに置きます。
2. `LootButton`にbutton_deviceを入れます。
3. `Entries`に要素を足し、それぞれの`Granter`にitem_granter_device、`Weight`に重みを入れます。
4. 出したくない候補は、`Weight`を0にします。

## 「こうしたい」のとき
### 何が出たかを画面に出したい
`loot_entry`に`@editable`の`hud_message_device`を足して、渡したあとに`Show`します。

```verse
# 断片（loot_entry に足す）
@editable
Message:hud_message_device = hud_message_device{}
```

### 一度出た物を外したい
残りの候補を`var Pool`の配列に持ちます。`PickEntry`は`for (Index -> Entry : Pool, ...)`で回して当たりの番号も返すようにし、`RemoveElement[Index]`で除いてから次の抽選をします。`loot_entry`は比較できないclassなので、`Find`で番号を探すことはできません。人ごとに外したい場合は、残りを`[agent][]loot_entry`にして、抜けた人の分を消します。

## 気をつけること
- `GrantItem`は、アイテムを登録していないgranterでは何も渡しません。「はずれ」のつもりでなければ、登録を忘れないでください。
- 連打すると、押した回数だけ抽選されます。回数を絞りたい場合は、ボタン側の回数制限か待ち時間を付けます。
- 小さい重みの当たりは、何回引いても出ないことがあります。必ず出したい場合は、回数を数えて保証する処理が必要です。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルと断片のコード。
- 未検証: UEFN での動き。

## 関連
- [GetRandomIntのAPI](../../verse-api/Verse/Random/GetRandomInt.md)
- [失敗しうる式の書き方](../01_VerseLanguage/FailableIdioms.md)
- [コインで買う](ItemShop.md)
