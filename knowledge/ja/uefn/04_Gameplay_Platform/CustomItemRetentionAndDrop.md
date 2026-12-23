# 自作アイテムの保持・預かり・ドロップ制御

> 要約: 自作アイテムが勝手に増える、消える、残量が戻る、落とされる。さらに`Accessed None trying to read Class`のエラーが出る。そんな原因と対策をまとめます。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（実機ログ・コード読み・ビルドが混在。確度が低いものは「確認したこと」に書いた）

## なぜ起きるのか

アイテムを配る、預かる、落とせなくする設計をするときに読んでください。付与と回収の基本は[ItemsInventoryAndClassSetup](ItemsInventoryAndClassSetup.md)にあります。

まず、プレイヤーの持ち物は、Push Changesやゲームのリセットをまたいで残ります。一方でVerseのクラスはPushで作り直されるので、古いクラスのアイテムが持ち物に残ります。

さらに、チーム移動や区画の出入りで持ち物が消えたり作り直されたりします。プレイヤーの操作によるドロップは、Verseの`Drop`の上書きも通りません。

## 対策

### 1. Push Changesで古いアイテムが残って増殖し、実行時エラーになる

Pushのログに`Verse path '…' has ClassSuper path '…' that is not registered. Nulling out.`が出て、カスタムアイテムや配布componentのクラスが作り直されます。

すると、新しい配布側は新クラスのcomponentで数えるので、古いアイテムを数えずに「もう1つ配る」動きになります。Pushのたびに増えていきます。古いアイテムの`OnSimulate`も、捨てられたクラスを読もうとして`Accessed None trying to read Class`の実行時エラーになります（開始20秒前後）。

新しいコードからは、古いアイテムをVerseの型で見分けられません。そこで、次の2つで片付けます。

- 入れ替わる前の古いコードが、ゲームリセットで呼ばれる`OnEndSimulation`で、自分の配ったアイテムを外す
- 取りこぼした分は、Pushで作り直されないエンジン側の値（`description_component.Name`など）を目印に、次回の確認時に外す

新しいコード側にだけ片付けを書いても足りないので、注意してください。

### 2. 「取り外しを断る」ではなく「落ちたら戻す／捨てられたら自分を消す」

`remove_item_query_event`にエラーを足して、取り外しを拒否する作りは避けましょう。というのも、Push後に古い処理のまま残ったアイテムが取り外しを断り、新しい側が外せなくなったためです。外す理由は通知に入っていないので、コードの`RemoveItem`（入れ替えや回収）まで拒否してしまいます。

配る側が外すときは、次の順番です。

1. 取り外しの許可を呼ぶ
2. `RemoveItem`
3. 失敗したら`Unequip`
4. それでもだめなら`RemoveFromParent`

`RemoveItem` / `Unequip`をifやnotの条件内で呼ぶと、失敗したときに取り外しごと巻き戻ります。結果を変数で受けてから調べてください（[01_VerseLanguage/FailableRollback](../01_VerseLanguage/FailableRollback.md)）。

落とせないアイテムを作りたい場合は、方法が2つあります。

1つ目は、クラスデザイナーの「アイテムドロップを許可（`bAllowItemDrop`）」です。変更前は「上書きしない」になっています（読み戻しは[ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)の2）。v43.12時点のVerseには、「落とせるか」を決めるAPIがありません。

2つ目は、持ち物の移動の通知`ChangeInventoryEvent`を見る方法です。落とせないアイテムがワールドに出たら、次のフレームで元の持ち主へ拾い直してあげます。持ち主は最初に持った人として覚えて、別の人に渡ったら戻します。

`OnAddedToScene`で世界に出たこと（`GetRootAgent`が失敗）を見る形と、拾えなければ`RemoveFromParent`してから`AddItemDistribute`する順番は、実機ではまだ確認していません。クリーンアップで`RemoveItem`した物は世界に残らないので、戻りません。

また、武器のテンプレートのような継承元のあるprefabでは、`item_component`を別のcomponentに置き換えないでください。テンプレートの子の形から外れて、検証エラーになります。標準の`item_component`の横に、落とせなくする印の拡張用componentを足してあげましょう。

「同じアイテムを持っていたら買えない（stackableは除く）」という制限は、型で同じ種類かを判定します。付与するアイテムに`stackable_component`が付いていれば、見ません。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Itemization }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 配った側がアイテムを外すときの順番
given_item_remover_component<public> := class<final_super>(component):
    var Given:[]entity = array{}

    Remember(Item:entity):void =
        set Given += array{Item}

    OnEndSimulation<override>():void =
        for (Item : Given):
            Remove(Item)
        set Given = array{}
        (super:)OnEndSimulation()

    Remove(ItemEntity:entity):void =
        if (Item := ItemEntity.GetComponent[item_component]):
            TakeOut(Item, ItemEntity)
            if (Item.GetParentInventory[]):
                # まだ持ち物にあるので、装備を外してからもう一度取り出す
                UnequipResult := Item.Unequip()
                if (UnequipResult.GetError[]):
                    Print("[item_remover] 装備を外せなかった")
                TakeOut(Item, ItemEntity)
            # Unequip の成否ではなく、まだどこかに付いているかで判断する
            if (ItemEntity.GetParent[]):
                Print("[item_remover] 取り出せないので、階層から外す")
                ItemEntity.RemoveFromParent()

    # 結果は変数で受ける。条件の中で呼ぶと、失敗時に巻き戻る
    TakeOut(Item:item_component, ItemEntity:entity):void =
        if (Inventory := Item.GetParentInventory[]):
            RemoveResult := Inventory.RemoveItem(ItemEntity)
            if (RemoveResult.GetError[]):
                Print("[item_remover] RemoveItem が失敗した")
```

上の2〜4の順番を書いた例です。ただし、`Unequip`の成功は「取り出せた」の印になりません。v44.00の実機では、装備していないアイテムでも成功しました（[Unequip](../../verse-api/UnrealEngine/item_component/Unequip.md)）。しかも、装備が外れるだけで持ち物には残ります。そのため、`Unequip`のあとに`RemoveItem`をもう一度試し、それでもentityに親が残っていれば`RemoveFromParent`しています。

配る側は、配った直後に`Remember`を呼んでください。取り外しの許可は、自分の作りに合わせて`Remove`の先頭に足してください。

### 3. 区画の出入りで持ち物を消して作り直すと、使いかけの残量が戻る

区画に入るたびに持ち物を消して、保存した個数から作り直すと、使いかけの消耗アイテムが満タンに戻ってしまいます。

そこで、`RemoveItem`で外したentityを人ごとに預かります（entityは消えません。退出した人の分は捨てます）。出るときに、どの持ち物にも入っていないものだけを戻します。リスポーン後に外れていれば、もう一度戻します。

足りない分だけは、保存した個数から足します。残量をcomponentに持たせておけば、同じentityが戻ると残量も戻るというわけです。この方法は実装と読み戻しまでで、実機ではまだ確認していません。

ただし、島を出て入り直したときは、保存した本数から作り直すので満タンになります。残量まで保存する場合は、保存データの形を変える必要があります（追加のみ。[SaveDataOperations](SaveDataOperations.md)）。

預かる方式では、次の実行時エラーが見つかりました。

| 起きること | 対策 |
|---|---|
| 置いた物が寿命で消えた後も、縮める処理が触ってしまう | 待ちの後と毎フレームで`IsInScene`を確認します |
| アイテムが外れた後も、spawnした処理がcomponentの一覧を触ってしまう | `OnEndSimulation`で終了の印を立て、処理を「終了待ち」とraceします |
| `OnBeginSimulation`からspawnしたループが、component終了後も動いて"not valid (pending kill)"になる | `OnSimulate`で回します |

### 4. 実行時に作ったアイテムは、原点から150 mを超えて付与するとアイコン・名前が既定に戻る

原点から15000cmより遠い所で、実行時に生成したアイテムを`AddItemDistribute`すると、アイコンなどが既定の汎用武器になります。Epicの既知の不具合FORT-1163708で、カリング距離と一致しています。参加直後のスポーンが244〜250 mの島では、初回ロードのときに多発しました。下の回避策の効果は、実機ではまだ確認していません。

回避するには、持ち主のキャラの近くに`item_component`を置いて（`PlaceInWorldAt`）から`AddItemDistribute`します。入らなければ`RemoveFromParent`で世界から外します。

この手順は、持ち主の近くで付与する1つの関数にまとめて、全部の経路をそこに通しましょう。

ちなみに、`icon_component`のテクスチャは遠いと読まれず、途中参加では距離に関係なく読まれません（Epicの既知の不具合FORT-1133046）。

### 5. チーム移動で持ち物が消える

チームを移すと、カスタムアイテムが持ち物から消えることがあります（[TeamsAsIsolationZones](TeamsAsIsolationZones.md)の5）。

### 6. 1つのフィールドに別の意味を持たせない

消耗アイテムの寿命を「スタック数 = 残り時間の単位数（例: 1秒あたり30）」にした例です。プレハブの既定は大きな数なのに、別の付与経路の`Count`が小さい値のままで、渡した直後にほぼ時間切れになりました。

単位を変えたら、アイテムを付与する全部の経路をgrepして揃えてください。そもそもスタック数を時間などに流用せず、専用の欄を作るのがオススメです。

### 7. `Drop()`は近くの同種アイテムを1つにスタックして「消えた」ように見える

ダイヤを5個`Drop`したら、4個が消えて位置もずれました。実際は、近くの同じアイテムが1個（スタック4）にまとまっていました。

`Drop`をやめて、`AddEntities`と位置指定でシーンに置く方式にすると、5個とも残って見えます。上に乗れば、標準の拾い処理で拾えました。

## 確認したこと
- 確認済み（v43.10。実機とビルド）: 2の取り外しの拒否で起きた問題と、外す方針。
- ビルドで確認（v43.12）: 2の`ChangeInventoryEvent`で拾い直す方法。
- 片側だけ確認（v43.10）: 1の増殖とエラー、4のアイコンの戻り、6、7。`item_component`を置き換えない件は、島の検証でエラー0を見たものです。
- 未検証: 2の`OnAddedToScene`を使う形、3の預かり方式（実装と読み戻しまで）、4の回避策の効果。

## 関連
- [ItemsInventoryAndClassSetup](ItemsInventoryAndClassSetup.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
- [TeamsAsIsolationZones](TeamsAsIsolationZones.md)
- [SaveDataOperations](SaveDataOperations.md)
