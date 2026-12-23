# component のライフサイクル（OnBeginSimulation / OnSimulate / OnReceive / OnEndSimulation）

> 要約: 依存先がまだ準備できていない、後片付けが走る順番が分からない、という場合に、componentの各フックで何をするかを整理します。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント（digest の記述。節 2・3 の実機確認はその旨を併記）

Scene Graphのcomponentは、すぐ済む設定や購読を`OnBeginSimulation`で行います。待ちやループは`OnSimulate`、後始末は`OnSimulate`冒頭の`defer`と`OnEndSimulation`です。

まず知っておきたいのは、同じフェーズの中でどのcomponentが先に呼ばれるかは保証されないことです。プレイヤー管理などの依存先が、まだ準備できていないことがあります。また、`OnReceive`は`<suspends>`ではないので、中では待てません。

`OnSimulate`は、componentの除去やセッション終了でキャンセルされます。それとは別に、アイテムがインベントリに入るなど親が変わると、もう一度実行されることがあります。シーンに無かったアイテムをインベントリに入れると、2回始まりました。

## ライフサイクルの扱い方

### 0. 呼ばれる順番
`OnAddedToScene` → `OnBeginSimulation` → `OnSimulate<suspends>` → `OnEndSimulation` → `OnRemovingFromScene`の順です。

`OnSimulate`のタスクは、`OnEndSimulation`の前にキャンセルされます。そのため、冒頭の`defer`が先、`OnEndSimulation`が後です。両方で後始末するなら「deferが先」と覚えておきましょう。

`OnEndSimulation`は`OnBeginSimulation`を済ませたcomponentにだけ呼ばれます。`OnRemovingFromScene`は`OnAddedToScene`を済ませたcomponentにだけ呼ばれます。通った段階の逆のフックだけが呼ばれるわけです。また、`OnAddedToScene`が終わったあとなら、シーン内のcomponentをクエリできます。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

shutdown_order_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        defer:
            Print("1: defer")   # 終了時はこちらが先
        Sleep(Inf)

    OnEndSimulation<override>():void =
        Print("2: end")         # 次にこちら
        (super:)OnEndSimulation()
```
（型チェック済み・v44.00）

終了するときは「1: defer」が先に、「2: end」が後に表示される形です。

### 1. 各フックでやること
| フック | やること |
|---|---|
| `OnBeginSimulation` | 先頭で`(super:)OnBeginSimulation()`を呼びます。購読・マテリアル設定・タグ付け・entity生成などの同期処理と、裏で動く物のような外部リソースの生成もここです |
| `OnSimulate<suspends>` | 待ちとループ。冒頭の`defer:`を後始末のフックとして使います |
| `OnReceive` | 条件のチェックと`event.Signal()`だけにします。戻り値は原則`false`です |
| `OnEndSimulation` | `Cancel()` / `RemoveFromParent()` / `RemoveTag`をして、最後に`(super:)OnEndSimulation()`を呼びます。`OnBeginSimulation`で作った外部リソースもここで解放します |

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

initial_state_event<public> := class(scene_event){}

join_event<public> := class<castable>(scene_event):
    Agent<public>:agent

session_component<public> := class<final_super>(component):
    var Cancelables:[]cancelable = array{}
    var Busy:logic = false
    JoinEvent:event(agent) = event(agent){}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Cancelables += array{Mesh.EntityEnteredEvent.Subscribe(OnEntered)}

    OnSimulate<override>()<suspends>:void =
        defer:
            RestoreInitialState()   # 除去・終了時に必ず走る
        Sleep(0.0)                  # 同じ entity / 子孫の component の準備を待つ
        Entity.SendDown(initial_state_event{})
        loop:
            Agent := JoinEvent.Await()
            RunSession(Agent)

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Request := join_event[SceneEvent], not Busy?):
            JoinEvent.Signal(Request.Agent)
        false

    OnEndSimulation<override>():void =
        for (C : Cancelables):
            C.Cancel()
        set Cancelables = array{}
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        Print("重なった")

    RestoreInitialState():void =
        Print("初期状態へ戻す")

    RunSession(Agent:agent)<suspends>:void =
        Print("セッション開始")
```
（型チェック済み・v44.00）

`OnBeginSimulation`で購読して、`OnSimulate`で待ち、`OnEndSimulation`で解除する一通りの形です。`OnReceive`は条件を見てSignalするだけなので、時間のかかる処理は`OnSimulate`側のRunSessionに任せます。

### 2. 子孫への送信や動き出しは1フレーム待つ
`OnSimulate`の最初で`Sleep(0.0)`してから、SendDownや移動を始めます。同じentityの見た目のcomponentなどがそろう前に送ると、最初の知らせを取りこぼします。

特に、実行時に作ったentity（プレハブなど）を`OnBeginSimulation`の中で`SetGlobalTransform`で動かさないでください。プレハブから人ごとに作った体を、根のcomponentの`OnBeginSimulation`で、遠く離れた持ち主の位置へ動かしたときのことです。子のentity（見た目のメッシュ）は作られた場所に残り、そのずれを保ったまま付いてきました。つまり、見た目が見えなくなったわけです。

移動を`OnSimulate`の`Sleep(0.0)`の後（1フレーム後）にしたら、子は正しく付いてきました。

また、子の`GetGlobalTransform`は、親を動かしたのと同じフレームでは古い値を返します（0.5秒後には新しい値になっていました）。動かした直後に子の位置を確かめたい場合は、1フレーム以上待ってください。

### 3. 同時に追加したcomponentの足並み
1回の`AddComponents`や`AddEntities`に入れたものは、フェーズごとに足並みをそろえて進みます。全員の初期化、全員の`OnAddedToScene`、全員の`OnBeginSimulation`の順です。C1の`OnBeginSimulation`の中では、C2は少なくとも`OnAddedToScene`まで済んでいます。

保証されないのは、同じフェーズ内で呼ばれる順番です。そのため、フックの中で`GetComponent[T]`した相手が、同じフェーズまで進んでいるとは限りません。

同じ`AddComponents`の配列で尋ねる側を先に並べると、`OnBeginSimulation`の中で取った相手は`IsSimulating[]`が失敗し、まだ開始前でした。相手を先に並べると開始済みになります。

digestの`GetComponent`には「AddedToScene / BeginSimulationのフェーズ中に呼ぶと、相手を同じフェーズまで進めてから返す」と書いてあります。実機では違う結果でした。ここは実機の動きを正とします。

配列の並び順で結果が変わるので、並び順には頼らないでください。フックの中で取った兄弟のcomponentは、設定値を読む程度にしておきます。相手の購読や初期化が済んでいる前提の処理は、`OnSimulate`の`Sleep(0.0)`の後で行いましょう。

### 4. 依存先の初期化は「準備完了イベントをAwait」で待つ
依存先のManagerが初期化されないとプレイヤー別のデータを引けない場合に、`Sleep(0.1)`を挟んで順番を作る実装はよくあります。実用的ですが、タイミング頼みです。

より堅いのは、依存先が公開する「プレイヤー準備完了」の`event`をAwaitすることです。新しく作るならこちらにしましょう。

依存が複数あるときは、まとめ役を1つ置きます。依存ごとの完了eventを登録して、全部をAwaitし、カウンタが0になったらReadyをSignalする役です。あとからAwaitしても取りこぼさないように、Readyは「済んだかどうか」のvarと組で持ちます。このまとめ役の形は、まだ確認していません。

### 5. OnEndSimulationが呼ばれない場合の扱い
ここは要確認の部分です。ある実装は「`OnEndSimulation`はUEFNが呼ばない場合がある」として予備扱いにし、ラウンド終了など別の経路でも後始末しています。別の実装は、`OnEndSimulation`と`OnSimulate`の`defer`を主な後始末として一貫して使っていて、問題は起きていません。

`OnEndSimulation`が呼ばれるのは、`OnBeginSimulation`を済ませたcomponentだけです。シミュレーションが終わる条件は「エクスペリエンスのリセット」と「親entityがシーンから外されたとき」です。「呼ばれない」という記録は、Beginまで届かなかったcomponentだった可能性がありますが、確かめていません。UEFNのセッション終了時にも必ず呼ばれるかは、まだ決着していません。

当面は、ラウンド寿命のものはラウンド終了で片付けましょう。シミュレーション寿命のものは、`OnEndSimulation`と`defer`の両方で、何度実行しても大丈夫な形で片付けます。Beginの前に外れる可能性があるcomponentは、後始末を`OnRemovingFromScene`側にも置いてあげてください。

### 6. componentは作ったentityから動かさない
componentを別のentityへ移すことは、v44.00ではサポート外です。今はエラーログが出るだけですが、将来のバージョンで禁止されると告知されています（[OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)の6）。v43.12までは、この移動に制限の記述はありませんでした。

`AddEntities`で別の親へ移すような、entityの親の付け替えは、これとは別の話です。

### 7. 初期化で取ってよいものと、古い参照
`OnBeginSimulation`や`OnSimulate`で取るのは自分のentityと子孫だけにして、ほかは開始後に取りましょう。`OnBeginSimulation`からspawnしたループは、componentが終了しても動き続けて "not valid (pending kill)" になります。ループは`OnSimulate`で回してください。

作り直しで古くなる参照や定期的な見張りは、[InitializationAndSelfHealing](InitializationAndSelfHealing.md)を見てください。

すでに外れたcomponentの一覧をあとから触るタスクは、`IsInScene`の確認と終了の印で止めます（[InitializationAndSelfHealing](InitializationAndSelfHealing.md)の4）。v44.00にはentity版の`(entity).IsInScene[]`もあります（`@available{4400}`）。entityへの参照を持ち続けるタスクは、自分や祖先ごとシーンから外れたかをこれで確かめられます。v43.12までは、componentの`IsInScene`で確かめていました。

### 8. 作り直しに備えて、初期値は一度だけ覚える
`OnSimulate`はもう一度実行されることがあるので、冒頭で覚える初期位置などは、上書きしないようにします。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

home_component<public> := class<final_super>(component):
    var HomeTransform:?transform = false

    OnSimulate<override>()<suspends>:void =
        # 2 回目の OnSimulate では、覚えた値を上書きしない
        if (not HomeTransform?):
            set HomeTransform = option{Entity.GetGlobalTransform()}
        Sleep(Inf)

    # 呼ぶ側: ラウンド開始などの仕切り直しの処理から呼ぶ
    ReturnHome<public>():void =
        if (Home := HomeTransform?):
            Entity.SetGlobalTransform(Home)
```
（型チェック済み・v44.10）

### 9. そのほかの決まりごと
componentのロジックは、エディタで編集している間もプレイ中も動きます。ゲーム開始のときだけ動かしたい場合は、Verseデバイスの`OnBegin()`でprefabをspawnする形にしましょう。

毎フレームの処理で物理との前後関係が必要なら、tickイベント（`TickEvents.PrePhysics` / `PostPhysics`）を使います。物理の前にtransformを直して、後で位置を読む形です。そうでなければ、`Sleep`などで時間を扱います。

また、ほかのcomponentに依存するcomponentは、原則として同じentityに置きます。

`FindEntitiesWithComponent`・`FindDescendantComponents`・`FindComponents`が、ライフタイム関数の中で追加・削除されたcomponentを返さないことがある不具合がありました。こちらはv43.00で修正が告知されています。古い版では、次のフックかフレームで検索し直してください。

## やりがちな失敗
- `OnReceive`の中で`Sleep`や`Await`をしようとする（できません）。
- `OnBeginSimulation`で、依存先のcomponentがもう初期化済みだと思い込む。同じバッチの相手が、まだ開始前で返ることがあります。
- `OnEndSimulation`の中で「deferはまだ走っていない」と考える（deferが先です）。
- `(super:)`の呼び出しを忘れる。

## 確認したこと
- 0の順番、`OnSimulate`が`OnEndSimulation`の前にキャンセルされること、逆のフックだけが呼ばれることは、digestの`component`のコメントに書かれている内容です。3の足並みの規則も、`AddComponents`のコメントに同じものがあります。
- 確認済み（v44.10）: シーンに無かったアイテムをインベントリに入れると`OnSimulate`が2回始まること。
- 確認済み（v43.00）: 2の子entityが置き去りになること、3の並び順で`IsSimulating[]`の結果が変わること。
- 型チェック済み: 0〜2のコード（v44.00）、8のコード（v44.10）。
- 未検証: 4の依存まとめ役の形。
- 要確認: 5の、セッション終了時に`OnEndSimulation`が必ず呼ばれるかどうか。
- 6はdigestとリリースノート（v44.00）の内容です。
- 9は公式ドキュメントの内容で、実機では見ていません。

## 関連
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [InitializationAndSelfHealing](InitializationAndSelfHealing.md)
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md)
