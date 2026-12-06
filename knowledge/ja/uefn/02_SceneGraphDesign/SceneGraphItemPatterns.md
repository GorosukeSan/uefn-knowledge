# Scene Graph アイテムの設計パターン（持ち手・装備中処理・消費・ドロップ）

> 要約: item_component ベースのカスタムアイテムで、「誰が持っているか」の追跡、装備中だけ動く処理、消費の順序、ドロップと後片付け、交換の原子化をまとめる。`ChangeInventoryEvent` / `ChangeEquippedEvent` / `Drop[transform]` / `AddItemDistribute` / `RemoveItem` を使う。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（節ごとに版と確かさを書く。実機の節は v43.x の確認のまま）

## 問題 / 背景
- 最後の 1 個を消すと、そのアイテムに付いた自分の component も止まる。
- 交換（外す → 付与）の途中で失敗すると、片方だけ実行されてしまう。
- アイテムの持ち主は、拾う・手放す・装備を替える・消えるたびに変わる。持ち主を最初に 1 回だけ調べる作りでは追従できない。

## 解決策

### 1. 拾えるアイテムの最小構成
`entity{}` に メッシュ / `item_component` / `fort_item_pickup_interactable_component` を AddComponents するだけ。component はその `entity{}` を指定して作る（別の entity から移さない → [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md) の 6）。ワールドへは `item_component.Drop[transform]` で出し、失敗時は台座の子として AddEntities する。拾われたかどうかは、`ChangeInventoryEvent.Await()` のあとに現在のインベントリがあるかで判定する。
- v43 からは `held_item_template` を Verse で継承する手もある（`my_held_item := class<concrete>(held_item_template){}`）。`AddEntities` で出すと、`item_component` と持ち主のポーズ用の `fort_item_owner_pose_modifier_component` を含む約 10 個の component が自動で付いた（片側だけ確認（v43.00））。ポーズの component はプレイヤーのキャラクター entity 側ではなく、このアイテム側に付く。持たせたときにポーズが変わるかは v43.00 時点で未確認。詳細は [01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md) の 6。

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
アイテム HUD などもこの派生にすると、手放し・消滅時の後片付けが一か所で済む。
- v44.00 のリリースノートで、「インベントリの削除イベントは、削除が終わってから届く」ように直ったと告知されている（実機では未確認）。届いた時点で、アイテムはもう元のインベントリに無い前提で読む。v43.12 までは、削除の完了前にイベントが届くことがあった。以前の版向けに入れていた「1 フレーム待ってから持ち主を読み直す」処理は、上の `Sleep(0.0)` のように残しておいても害は無い。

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
- `GetPlayerInput` は `player` を受ける（`/Verse.org/Input`、`<transacts><decides>`）。agent のままでは渡せない。`FindOwnerAgent` は自前のヘルパー。
- 入力は `AddInputMapping` ＋ `GetInputEvents(Action).BeginDetectEvent.Await()`。押している間は Begin/End を race する。v43.12 までは、入力はこの 2 つの購読だけだった。
- v44.00 では、アイテムの entity を `player_input.Subscribe(Entity, InputPriorities.Game)` で購読させて component の `OnReceive` で受ける形と、呼ぶたびに 1 つ保持する `AddMapping`（cancelable で自分の分だけ外す。装備中だけ有効にするのに向く）も入った。ただしどちらも `@experimental`（digest の宣言）で、公開する島では使えない → [SceneGraphInputSubscription](SceneGraphInputSubscription.md)。
- 演出は、同じ entity の `fort_item_ability_component` の能力をキャラクター entity に `Use` し、停止は `Cancel[]` を試し、だめなら `RemoveFromParent` する。

### 4. 消費の順序
「効果 → 演出 → 消費（stackable なら StackSize-1、最後の 1 個なら RemoveItem → RemoveFromParent）」の順にする。後始末の待機（演出の停止・設置物の削除）は、component の外の関数を spawn して行う（自分が止まっても走る）。連打防止の `UseInterval` と、解除・消滅時用の `OnUnequipped` フックを基底に用意しておく。

### 5. 交換・強化は `<decides><transacts>` 1 関数で原子化
- 書き方（`RemoveItem` / `AddItemDistribute` を 1 関数に並べ、result は `GetSuccess[]` で failable にする）と、巻き戻せない通貨払いの手動補償は [01_VerseLanguage/AtomicTransactions](../01_VerseLanguage/AtomicTransactions.md)。呼び出し側で `not SwapAndAdd[...]` と書くと、成功しても巻き戻る → [01_VerseLanguage/FailableRollback](../01_VerseLanguage/FailableRollback.md)。
- アイテム固有の注意: 装備通知（`ChangeEquippedEvent`）の中では入れ替えず、1 フレーム待ってから行う。

### 6. ドロップと後片付け
プレハブを生成して `item_component.Drop[transform]` で出し、生成物を記録しておく。終了時に「インベントリに入っていない」ものだけ `RemoveFromParent` する。確率は、要素ごとの独立抽選と一括抽選を明示的に分ける。
- **`Drop[transform]` のピックアップは、近くの同じアイテムとスタックがまとまる**（片側だけ確認（v43.10））。5 個落とすと見かけ 1 個（スタック 4）になり、位置もずれて「落ちない」と報告された。1 個ずつ見せたいときは、アイテムの entity をシーンに追加して `SetGlobalTransform` で置く。拾う処理は標準の仕組みのままでよい（自作は要らない）。

### 7. 見た目データの読み取り
アイコン・レア度・説明は標準 component から読む。プレハブを一時生成（ワールドに出さない）して読む方法は、シーン外の entity から読めるかどうか未検証。

### 8. Push でクラスが作り直されたとき、持ち物の古いアイテムが残る（片側だけ確認（ログの時系列と、対策後の再ログのみ））
- Push Changes のログに `Verse path '…' has ClassSuper path '…' that is not registered. Nulling out.` が出て、カスタムアイテム・配布 component のクラスが作り直される。プレイヤーの持ち物は Push やゲームリセットをまたいで残るので、次の 2 つが起きる。
  1. 新しい配布側は新クラスの component で数えるため古いアイテムを数えず、「もう 1 つ配る」。Push のたびに増える。
  2. 古いアイテムの `OnSimulate` が、捨てられたクラスを読もうとして `Accessed None trying to read Class` の実行時エラーになる（開始 20 秒前後）。
- 新しいコードからは、古いアイテムを Verse の型で見分けられない。対策: 入れ替わる前の古いコードが `OnEndSimulation`（ゲームリセットで呼ばれる）で、自分の配ったアイテムを外す。取りこぼす分は、Push で作り直されないエンジン側の値（`description_component.Name` など）を目印にして、次回の確認時に外す。
- **「取り外しを断る」実装にしない**: `remove_item_query_event` に error を足して「外せない」を作ると、Push 後に古い処理のまま残ったアイテムが、新しい側の取り外しまで断る。コードの `RemoveItem`（入れ替え・回収）まで拒否してしまう点も同じ（クエリのイベントに「外す理由」が入っていない）。代わりに `ChangeInventoryEvent` で持ち物の外へ出たのを見て、自分の entity を消す。配る側が外すときは、先に `AllowRemoval` を呼んで、消されないようにする。
- 外す手順は `RemoveItem` → 失敗なら `Unequip` → それでもだめなら `RemoveFromParent`。`RemoveItem` / `Unequip` は `if` の条件内で呼ぶと、失敗時に取り外しごと巻き戻る。結果を変数で受けてから調べる。

### 9. 落とせないアイテム: プレイヤー操作のドロップは `Drop` の上書きを通らない（未検証）
- `item_component` の `Drop` を上書きしても、プレイヤー操作によるドロップは止められない、という観察がある（実機のプレイでは未確認）。インベントリの移動通知（`ChangeInventoryEvent`）を見て、落とせないアイテムがワールドに出たら、次のフレームで元のインベントリに拾い直す（`PickUp`。拒否されたら `RemoveFromParent` して `AddItemDistribute`）。持ち主は最初に持った人を覚え、別の人に渡ったら戻す。クリーンアップで `RemoveItem` した物は世界に残らないので、戻らない。
- 世界に落ちたことの判定を `OnAddedToScene` ＋ `GetRootAgent` の失敗で行う案もある。未検証（発火条件は説明に基づく）。
- クラス設定には「アイテムドロップを許可」があるが、Verse には「落とせるか」を決める API が v43.12 時点では無い。同じアイテムを持っていたら買えない、という判定は、型で同種を判定し、付与するアイテムに `stackable_component` が付いていれば見ない。
- prefab がテンプレートの子のとき、`item_component` を自作 component に置き換えると、テンプレートの形から外れて検証エラーになる。標準の `item_component` の横に足すだけの component（落とせない印）にする。継承元のある prefab は、置換せず追加で拡張する。

### 10. 外したアイテムの entity は消えない。預かって戻すと component の状態（残量）が保たれる（片側だけ確認（実装と読み戻し。実機は未確認））
- 入場のたびに持ち物を消して、保存した個数から作り直すと、使いかけの残量が満タンに戻る。`RemoveItem`（entity は消えない）で外した entity を人ごとに預かり（退出した人の分は捨てる）、出るときに「どの持ち物にも入っていないものだけ」戻す。リスポーンのあとに外れていれば、もう一度戻す。足りない分だけ、保存個数から足す。
- 残量を component に持たせておけば、同じ entity が戻れば残量も戻る。島を出て入り直すと、保存した本数から作り直すので満タンになる（残量を保存するなら、保存データの形を変える）。
- 預けている間に起きた実行時エラーの型は [InitializationAndSelfHealing](InitializationAndSelfHealing.md) の 4（寿命で消えた後も縮める処理、外れた後も component の一覧を触る処理）。

### 11. 原点から遠い場所でカスタムアイテムを付与すると、アイコン・名前が既定に戻る（既知のバグ。片側だけ確認（報告があり、ログの傾向と一致）。修正の効果は実機未確認）
- 原点から 15000cm より遠い所で、実行時に作ったアイテムを `AddItemDistribute` すると、アイコン等が既定の汎用武器になる（カリング距離と一致）。参加直後のスポーン位置が原点から大きく離れた島で、初回ロードで多発した。`icon_component` のテクスチャも、遠いと読まれず、途中参加では距離に関係なく読まれない報告がある。
- 回避: 持ち主のキャラの近くへ `item_component` を置いて（`PlaceInWorldAt`）から `AddItemDistribute` し、入らなければ `RemoveFromParent` で世界から外す。
```verse
# 断片（手順の骨組みだけ。本体は書いていない）
(Inventory:inventory_component).AddItemNearHolder(NewItem:item_component):void =
    # 位置を持ち主の近くへ → AddItemDistribute → 入らなければ RemoveFromParent
```

## アンチパターン
- 所有者を `OnSimulate` の冒頭で 1 回だけ解決する。
- 消費を先に行い、後続の処理が止まる。

## 関連
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [SceneGraphInputSubscription](SceneGraphInputSubscription.md)
- [InitializationAndSelfHealing](InitializationAndSelfHealing.md)
- [01_VerseLanguage/ClassAndTypeDesign](../01_VerseLanguage/ClassAndTypeDesign.md)
- [01_VerseLanguage/AtomicTransactions](../01_VerseLanguage/AtomicTransactions.md)
- [01_VerseLanguage/FailableRollback](../01_VerseLanguage/FailableRollback.md)
