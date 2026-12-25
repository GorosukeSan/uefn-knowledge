# 触れるとコインが増えて、少し後に復活する

> 要約: コースやマップにコインを置いて、触れた人ごとに枚数を数え、取られたコインは時間がたったら復活させたいときに使います。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }
using { /Fortnite.com/Playspaces }
using { /UnrealEngine.com/Temporary/Diagnostics }

# コインたちの親 entity に 1 つ。誰が何枚持っているかを数える
coin_bank_component<public> := class<final_super>(component):
    var Coins<private>:[agent]int = map{}
    var Subscriptions<private>:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array{Playspace.PlayerRemovedEvent().Subscribe(Forget)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set Coins = map{}
        (super:)OnEndSimulation()

    # 呼ぶ側はコイン。戻り値は増えたあとの枚数
    Add<public>(Agent:agent, Amount:int):int =
        NewTotal := GetCoins(Agent) + Amount
        if (set Coins[Agent] = NewTotal) {}
        NewTotal

    GetCoins<public>(Agent:agent)<transacts>:int =
        Coins[Agent] or 0

    # 抜けた人の分を除いて、map を作り直す
    Forget<private>(Leaving:player):void =
        var Rest:[agent]int = map{}
        for (Agent -> Count : Coins, Agent <> Leaving):
            if (set Rest[Agent] = Count) {}
        set Coins = Rest

# コイン 1 枚の entity に付ける
coin_component<public> := class<final_super>(component):
    @editable
    Value<public>:int = 1

    @editable
    RespawnSeconds<public>:float = 10.0

    OnSimulate<override>()<suspends>:void =
        if:
            Mesh := Entity.GetComponent[mesh_component]
            Parent := Entity.GetParent[]
            Bank := Parent.GetComponent[coin_bank_component]
        then:
            loop:
                Other := Mesh.EntityEnteredEvent.Await()
                if (Agent := Other.GetComponent[possessable_component].Agent?):
                    Total := Bank.Add(Agent, Value)
                    Print("コイン: {Total}")
                    # 取れない間は、見た目と当たり判定を消す
                    set Mesh.Visible = false
                    set Mesh.Queryable = false
                    defer:
                        set Mesh.Visible = true
                        set Mesh.Queryable = true
                    Sleep(RespawnSeconds)
```

## 全体の流れ
1. `coin_component`がメッシュへの重なりを`Await`で待ちます。
2. 重なった相手がプレイヤーの体なら、親の`coin_bank_component`の`Add`を呼んで、その人の枚数を増やします。
3. 見た目と当たり判定を消して`RespawnSeconds`だけ待ち、元に戻して1に戻ります。
4. 抜けた人の枚数は、`coin_bank_component`が`PlayerRemovedEvent`で消します。

componentを2つに分けているのは、受け持つ範囲の違う2つの処理があるからです。「取られて消えて戻る」はコイン1枚ごとの話で、「誰が何枚持っているか」はコイン全部で1つの話です。枚数をコインの中に持たせると、置いた数だけ枚数の記録が分かれてしまい、合計が分からなくなります。

## 解説
### 枚数は、体ではなく人をキーにして持つ
```verse
    var Coins<private>:[agent]int = map{}
```
`agent`は「その人」で、キャラクターのentityは「今の体」です。体は復帰すると別の物になるので、体をキーにすると倒されたあとに0枚から数え直しになります。持ち物や点数のように人に付いていくものは`agent`をキーにします。重なったentityから`possessable_component`の`Agent?`をたどるのは、そのためです。

### 3つの前提は1つのifにまとめる
```verse
        if:
            Mesh := Entity.GetComponent[mesh_component]
            Parent := Entity.GetParent[]
            Bank := Parent.GetComponent[coin_bank_component]
        then:
```
どれが欠けても「このコインは反応しない」で扱いが同じなので、ネストせずに並べています。後ろの行では、前の行で定義した変数を使えます。裏を返すと、置き方を間違えてもエラーは出ず、ただ反応しないコインになります。原因を分けて知りたい段階では、`if`を分けてそれぞれの`else`で`Print`します。

### 取られている間は、待たないことで重複を防ぐ
```verse
            loop:
                Other := Mesh.EntityEnteredEvent.Await()
```
`Subscribe`で受ける書き方だと、「いま取られている最中か」というフラグを自分で持つことになります。`Await`のループなら、`Sleep`している間は次の重なりを待っている人がいないので、フラグが要りません。`Await`が返ってから`Sleep`に入るまでに待つ処理は無いので、その間に別の人の分が処理されることもありません。

`Await`は「待ち始めた後の通知」だけを受け取ります（[eventの意味](../01_VerseLanguage/EventAndTaskSemantics.md)）。ここでは取りこぼしても困りませんが、取りこぼせない通知にこの形は使えません。

`loop`は`OnSimulate`の中にあるので、componentのシミュレーションが終わると一緒に取り消されます。解除のコードが要るのは、`Subscribe`した`coin_bank_component`の側だけです。

### entityは残して、見た目と当たりだけを切る
```verse
                    set Mesh.Visible = false
                    set Mesh.Queryable = false
```
復活させたいので、entityはシーンから外しません。外すと、復活を待っているこの`OnSimulate`自身が止まってしまいます。`Visible`だけをオフにすると、見えないコインに当たり判定が残ります。`Queryable`をオフにすると入退場のイベントも止まるので、この2行はいつも一緒に書きます。

戻す2行は`defer`に入れています。`Sleep`の途中でシミュレーションが終わっても、消えたままのコインを残さないためです（[defer](../../verse-language/defer.md)）。

### mapの読み書きは、失敗する可能性がある式として扱う
```verse
        NewTotal := GetCoins(Agent) + Amount
        if (set Coins[Agent] = NewTotal) {}
        NewTotal
```
`set Coins[Agent] = …`は失敗する可能性がある式なので、`if`のような失敗コンテキストが必要です（外に書くとV3512。[map](../../verse-language/map.md)）。読む側も、持っていない人の`Coins[Agent]`は失敗するので、`GetCoins`の`or 0`でデフォルト値をここ1か所に決めています。

`Add`が増えた後の枚数を返すので、呼んだ側は枚数を取得し直さずに表示に使えます。`Add`にはエフェクト指定子が無いため、`if`の条件や`<decides>`の関数からは呼べません。「足せたら次へ」のように条件に並べたくなったら、`<transacts>`を付けます。

### 抜けた人の分は、残す人だけで作り直す
```verse
        for (Agent -> Count : Coins, Agent <> Leaving):
            if (set Rest[Agent] = Count) {}
```
抜けた人の要素には何もしないので、条件は`for`の括弧に書きます。イベントが渡す`Leaving`は`player`で、mapのキーは`agent`ですが、`player`は`agent`の派生なので、変換せずに`<>`で比べられます。

## 置き方
1. 空のentityを作り（名前は`Coins`など）、`coin_bank_component`を付けます。
2. その子にコインのentityを作り、`mesh_component`と`coin_component`を付けます。
3. コインのメッシュは、コリジョンプロファイルがOverlapのものを使います。
4. `Value`（1枚の価値）と`RespawnSeconds`（復活までの秒数）を設定します。
5. コインは、`coin_bank_component`を付けたentityの直接の子にします。コードは`GetParent`で1つ上だけを見ています。

## 「こうしたい」のとき
### 1回きりのコインにしたい
元に戻す`defer`のブロックと`Sleep`を消し、代わりにentityを親から外します。

```verse
# Total の表示のあと
Entity.RemoveFromParent()
```

### 枚数をほかの仕掛けから読みたい
同じ親の下のcomponentから`Bank.GetCoins(Agent)`を呼びます。支払いに使う場合は、足りるか調べて減らす処理を`coin_bank_component`に足します（[コインを払ってアイテムを買う](ItemShop.md)の`TrySpend`と同じ形です）。

## 気をつけること
- 標準のcubeを範囲に使うと、入った人が押し出されます。すり抜けて取れるコインにするなら、重なりのメッシュを使いましょう（[範囲検知（Volume / ゾーン）の設計](../02_SceneGraphDesign/VolumeZoneDesign.md)）。
- 枚数は保存していません。セッションをまたいで残したい場合は[セーブデータ（persistable）の読み書きとスキーマ変更](../01_VerseLanguage/SaveDataPatterns.md)を見てください。

## 関連
- [範囲検知の設計](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [プレイヤー退出・途中退出の後始末](../04_Gameplay_Platform/PlayerLeaveCleanup.md)
- [コインを払ってアイテムを買う](ItemShop.md)
