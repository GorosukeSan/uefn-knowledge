# Scene Graph アイテムの設計パターン（持ち手・装備中処理・消費・ドロップ）

> 要約: 自作アイテムで、持ち主を追えなくなる、最後の1個を使うと処理が止まる、ドロップするとまとまってしまう、といった困りごとを持つ人向けに、item_componentの作り方と注意点を紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（節ごとに版と確かさを書く。実機の節は v43.x の確認のまま）

## アイテムでつまずきやすい所

自作アイテムには、気を付けたい所が3つあります。最後の1個を消すと、そのアイテムに付いた自分のcomponentも止まります。

「外して付与する」という交換の途中で失敗すると、片方だけ実行されてしまいます。

持ち主は、拾う、手放す、装備を替える、消える、のたびに変わります。最初に1回だけ調べる作りでは、追いかけられません。

このページでは、持ち主の追跡、装備中だけ動く処理、消費の順番、ドロップと後片付け、交換の原子化を順に見ていきます。使うのは、`ChangeInventoryEvent`、`ChangeEquippedEvent`、`Drop[transform]`、`AddItemDistribute`、`RemoveItem`などです。

## 作り方

### 1. 拾えるアイテムの最小構成

`entity{}`に、メッシュ、`item_component`、`fort_item_pickup_interactable_component`をAddComponentsするだけです。componentは、その`entity{}`を指定して作ってください（別のentityから移さないでください。[OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)の6）。

ワールドへは`item_component.Drop[transform]`で出します。失敗した場合は、台座の子としてAddEntitiesします。拾われたかどうかは、`ChangeInventoryEvent.Await()`の後に、インベントリに入っているかで判定します。

v43からは、`held_item_template`をVerseで継承する方法もあります（`my_held_item := class<concrete>(held_item_template){}`）。`AddEntities`で出すと、約10個のcomponentが自動で付きました。

この中には`item_component`と、持ち主のポーズ用の`fort_item_owner_pose_modifier_component`も含まれます。ポーズのcomponentは、キャラクター側ではなくアイテム側に付きます。持たせたときにポーズが変わるかは、まだ確認していません。詳しくは[01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md)の6を見てください。

### 2. 持ち手（holder）の追跡を基底化

```verse
# 断片
holder_tracker_component<public> := class<abstract><final_super>(component):
    OnSimulate<override>()<suspends>:void =
        loop:
            UpdateHolder()          # 変わったときだけ OnHolderRemoved / OnHolderAdded
            race:
                Item.ChangeEquippedEvent.Await()
                Item.ChangeInventoryEvent.Await()
            Sleep(0.0)
    FindHolder<protected>()<decides><transacts>:agent   # 持ち主 / 装備者 / 友好アイテム装備者…
```

装備とインベントリの変化を待って、持ち主が変わったときだけ知らせる基底です。アイテムのHUDなどもこの派生にすると、手放したときや消えたときの後片付けが1か所で済みます。

v44.00では、インベントリの削除イベントが、削除の完了後に届くように直ったと告知されています（実機では未確認）。届いた時点で、アイテムはもう元のインベントリに無い前提で読んでください。

v43.12までは、削除の完了前に届くことがありました。以前の版向けの「1フレーム待ってから持ち主を読み直す」処理は、上の`Sleep(0.0)`のように残しておいても害はありません。

### 3. 装備中だけ動く

```verse
# 断片
OnSimulate<override>()<suspends>:void =
    loop:
        if (Item.IsEquipped[], Agent := FindOwnerAgent[], Player := player[Agent], Input := GetPlayerInput[Player]):
            race:
                AwaitUnequipped()
                RunWhileEquipped(Agent, Input)
        else:
            Item.ChangeEquippedEvent.Await()
```

装備している間だけ処理を回して、しまったら止める形です。`FindOwnerAgent`は自前のヘルパーです。

`GetPlayerInput`は`/Verse.org/Input`の`<transacts><decides>`の関数で、`player`を受け取ります。agentのままでは渡せません。

入力は、`AddInputMapping`をして`GetInputEvents(Action).BeginDetectEvent.Await()`で受けます。押している間の処理は、BeginとEndをraceします。v43.12までは、入力はこの2つの購読だけでした。

v44.00では別の受け方も入りました。アイテムのentityを`player_input.Subscribe(Entity, InputPriorities.Game)`で購読させて、`OnReceive`で受ける形です。

装備中だけ有効にするのに向いた`AddMapping`も入りました。呼ぶたびに1つ保持して、cancelableで自分の分だけ外せます。ただ、どちらも`@experimental`なので、公開する島では使えません（[SceneGraphInputSubscription](SceneGraphInputSubscription.md)）。

演出は、同じentityの`fort_item_ability_component`の能力を、キャラクターのentityに`Use`します。停止は`Cancel[]`を試して、だめなら`RemoveFromParent`してください。

### 4. 消費の順序

順番は、「効果 → 演出 → 消費」にしましょう。消費は、stackableならStackSize-1です。最後の1個なら、RemoveItemしてからRemoveFromParentします。

演出の停止や設置物の削除のような後始末の待ちは、componentの外の関数をspawnして行います。こうすると、自分が止まっても走ります。

連打を防ぐ`UseInterval`と、解除や消滅のときに呼ぶ`OnUnequipped`フックは、基底に用意しておくのがオススメです。

### 5. 交換・強化は`<decides><transacts>` 1関数で原子化

`RemoveItem`と`AddItemDistribute`を1つの関数に並べて、resultは`GetSuccess[]`で失敗するようにします。書き方と、巻き戻せない通貨払いの手動の補償は、[01_VerseLanguage/AtomicTransactions](../01_VerseLanguage/AtomicTransactions.md)を見てください。

呼び出し側で`not SwapAndAdd[...]`と書くと、成功しても巻き戻ってしまいます（[01_VerseLanguage/FailableRollback](../01_VerseLanguage/FailableRollback.md)）。

もう一つ、装備通知（`ChangeEquippedEvent`）の中では入れ替えないでください。1フレーム待ってから行います。

### 6. ドロップと後片付け

プレハブを生成して`item_component.Drop[transform]`で出し、出したものを記録しておきます。終了時には、「インベントリに入っていない」ものだけ`RemoveFromParent`してください。確率がある場合は、要素ごとの独立抽選と一括抽選をはっきり分けます。

ここで引っかかりやすいのが、**`Drop[transform]`のピックアップは、近くの同じアイテムとスタックがまとまる**ことです。5個落とすと見かけは1個（スタック4）になり、位置もずれて「落ちない」と報告されました。

1個ずつ見せたい場合は、アイテムのentityをシーンに追加して、`SetGlobalTransform`で置きましょう。拾う処理は標準の仕組みのままで大丈夫です。

### 7. 見た目データの読み取り

アイコン、レア度、説明は標準componentから読みます。プレハブをワールドに出さずに一時生成して読む方法もありますが、シーン外のentityから読めるかは、まだ確かめていません。

### 8. Pushでクラスが作り直されたとき、持ち物の古いアイテムが残る（片側だけ確認（ログの時系列と、対策後の再ログのみ））

Push Changesのログに`Verse path '…' has ClassSuper path '…' that is not registered. Nulling out.`が出ると、カスタムアイテムや配布componentのクラスが作り直されています。プレイヤーの持ち物はPushやゲームリセットをまたいで残るので、次の2つが起きます。

1つ目は、アイテムが増えることです。新しい配布側は新クラスのcomponentで数えるので、古いアイテムを数えずに「もう1つ配る」ことになります。

2つ目は実行時エラーです。古いアイテムの`OnSimulate`が捨てられたクラスを読もうとして、`Accessed None trying to read Class`になります（開始20秒前後）。

新しいコードからは、古いアイテムをVerseの型で見分けられません。そこで、入れ替わる前の古いコードが、ゲームリセットで呼ばれる`OnEndSimulation`で、自分の配ったアイテムを外します。取りこぼした分は、`description_component.Name`のようなPushで作り直されないエンジン側の値を目印にして、次の確認のときに外してください。

このとき、**「取り外しを断る」実装にはしないでください**。`remove_item_query_event`にerrorを足して「外せない」を作ると、古い処理のまま残ったアイテムが、新しい側の取り外しまで断ります。

クエリのイベントには「外す理由」が入っていないので、コードの`RemoveItem`（入れ替えや回収）まで拒否してしまいます。代わりに、`ChangeInventoryEvent`で持ち物の外へ出たのを見て、自分のentityを消します。配る側が外すときは、先に`AllowRemoval`を呼んで、消されないようにしてください。

外す手順は、`RemoveItem`、失敗なら`Unequip`、それでもだめなら`RemoveFromParent`です。`RemoveItem`や`Unequip`を`if`の条件の中で呼ぶと、失敗したときに取り外しごと巻き戻ります。結果を変数で受けてから調べてください。

### 9. 落とせないアイテム: プレイヤー操作のドロップは`Drop`の上書きを通らない（未検証）

`item_component`の`Drop`を上書きしても、プレイヤー操作のドロップは止められない、という観察があります（実機のプレイでは未確認）。

対処としては、インベントリの移動通知（`ChangeInventoryEvent`）を見ます。落とせないアイテムがワールドに出たら、次のフレームで`PickUp`して元のインベントリに拾い直してください。拒否されたら、`RemoveFromParent`して`AddItemDistribute`します。

持ち主は最初に持った人を覚えておいて、別の人に渡ったら戻します。クリーンアップで`RemoveItem`した物は世界に残らないので、戻りません。

世界に落ちたことを、`OnAddedToScene`と`GetRootAgent`の失敗で判定する案もあります。発火の条件は説明をもとにしたもので、確かめていません。

クラス設定には「アイテムドロップを許可」がありますが、Verseには「落とせるか」を決めるAPIがv43.12の時点でありません。

「同じアイテムを持っていたら買えない」という判定は、型で同じ種類かを判定します。ただし、付与するアイテムに`stackable_component`が付いていると、この判定はしません。

prefabがテンプレートの子の場合は、`item_component`を自作componentに置き換えないでください。テンプレートの形から外れて、検証エラーになります。標準の`item_component`の横に、落とせない印のcomponentを足すだけにします。継承元のあるprefabは、置換せずに追加で拡張してください。

### 10. 外したアイテムのentityは消えない。預かって戻すとcomponentの状態（残量）が保たれる（片側だけ確認（実装と読み戻し。実機は未確認））

入場のたびに持ち物を消して、保存した個数から作り直すと、使いかけの残量が満タンに戻ってしまいます。

`RemoveItem`してもentityは消えないので、外したentityを人ごとに預かっておきます（退出した人の分は捨てます）。出るときには、「どの持ち物にも入っていないものだけ」戻してください。

リスポーンの後に外れていた場合は、もう一度戻します。足りない分だけ、保存した個数から足します。

残量をcomponentに持たせておけば、同じentityが戻ると残量も戻ります。ただし、島を出て入り直すと保存した本数から作り直すので、満タンになります。残量も保存したい場合は、保存データの形を変えてください。

預けている間に起きた実行時エラーの型は、[InitializationAndSelfHealing](InitializationAndSelfHealing.md)の4を見てください。寿命で消えた後も縮める処理や、外れた後もcomponentの一覧を触る処理の話です。

### 11. 原点から遠い場所でカスタムアイテムを付与すると、アイコン・名前が既定に戻る（既知のバグ。片側だけ確認（報告があり、ログの傾向と一致）。修正の効果は実機未確認）

原点から15000cmより遠い所で、実行時に作ったアイテムを`AddItemDistribute`すると、アイコンなどがデフォルトの汎用武器になります。この距離は、カリング距離と一致します。

参加直後のスポーン位置が原点から大きく離れた島では、初回のロードで多発しました。`icon_component`のテクスチャも、遠いと読まれないという報告があります。途中参加では、距離に関係なく読まれないそうです。

回避するには、`PlaceInWorldAt`で`item_component`を持ち主のキャラの近くへ置いてから、`AddItemDistribute`します。入らなければ、`RemoveFromParent`で世界から外してください。

```verse
# 断片（手順の骨組みだけ。本体は書いていない）
(Inventory:inventory_component).AddItemNearHolder(NewItem:item_component):void =
    # 位置を持ち主の近くへ → AddItemDistribute → 入らなければ RemoveFromParent
```

手順の骨組みだけを書いたもので、本体は省いています。

### 12. 2つ目のアイテムは、動いているprefabを複製して中身だけ差し替える（片側だけ確認（v44.00のエディター）。持った見え方は実機未確認）

2つ目を作るときは、次の手順が使えます。

1. Pythonの`EditorAssetLibrary.duplicate_asset`でprefabを複製し、新しいメッシュを取り込んでVerseを1度ビルドします（メッシュのcomponentクラスができます）。
2. MCPの`RemoveComponent`と`AddComponent`で、`Default__<prefab>_C`のメッシュを差し替えます。引数はcomponentの実体ではなく、`entity`と`componentClass`です。
3. アイコンは`ObjectToolset.SetProperties`で`icon_component`の`icon`に入ります。名前はmessageなのでMCPでは入らないため、配るときにVerseで`description_component.Name`へ入れてあげましょう。

アイテムを見分けるには、配るときに目印のcomponentを足して、`GetComponent`で調べます。だれが持っても働きます。

### 13. 所持数を数える: agentの子のインベントリから`FindItems(型)`（型チェックまで。挙動は未検証）

持ち物は、entityの親子でできています。agent、根の`inventory_component`、種類ごとの`inventory_component`、アイテムのentity（`item_component`）という形です。

`FindItems`は子孫のインベントリまで探し、`GetItems`はそのインベントリだけを見ます。スタックするアイテムはentity1つで複数個なので、entityの数ではなく`StackSize`を足してください。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/Verse }

item_counter_component := class<final_super>(component):
    CountItems(Agent:agent, ItemType:castable_subtype(item_component))<transacts>:int =
        var Total:int = 0
        for:
            Child : Agent.GetEntities()
            Inventory := Child.GetComponent[inventory_component]
            Item : Inventory.FindItems(ItemType)
        do:
            if (Stack := Item.GetComponent[stackable_component]):
                set Total += Stack.StackSize
            else:
                set Total += 1
        Total

    # 呼ぶ側: 数を見て、上限に達していれば渡さない
    CanReceive<public>(Agent:agent, ItemType:castable_subtype(item_component), Limit:int)<decides><transacts>:void =
        CountItems(Agent, ItemType) < Limit
```
（型チェック済み・v44.10）

agentの子のインベントリを回って、指定した型の数を数えるコードです。CanReceiveは、上限に達していたら失敗するので、渡す前の確認に使えます。

## やりがちな失敗

所有者を`OnSimulate`の冒頭で1回だけ調べる作りは避けましょう。消費を先にして、後の処理が止まってしまうのもよくある失敗です。

## 確認したこと
- 片側だけ確認（v43.00）: `held_item_template`の継承で、約10個のcomponentが自動で付くこと。
- 片側だけ確認（v43.10）: ドロップしたピックアップがまとまること。
- 片側だけ確認: 8、10、11、12の内容。10と12は実機未確認で、11は修正の効果が実機未確認です。
- 公式ドキュメントやリリースノートが元（実機では未確認）: v44.00の削除イベントの修正。
- 型チェックまで: 13のコード。挙動は未検証です。
- 未検証: 7のシーン外からの読み取り、9の落とせないアイテムの話。持たせたときのポーズの変化もv43.00の時点で未確認です。

## 関連
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [SceneGraphInputSubscription](SceneGraphInputSubscription.md)
- [InitializationAndSelfHealing](InitializationAndSelfHealing.md)
- [01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md)
- [01_VerseLanguage/AtomicTransactions](../01_VerseLanguage/AtomicTransactions.md)
- [01_VerseLanguage/FailableRollback](../01_VerseLanguage/FailableRollback.md)
