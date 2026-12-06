# component のライフサイクル（OnBeginSimulation / OnSimulate / OnReceive / OnEndSimulation）

> 要約: 即時の設定・購読は OnBeginSimulation、待ち・ループは OnSimulate、後始末は OnSimulate 冒頭の defer と OnEndSimulation（defer が先に走る）。同時に追加した component は「フェーズの区切り」までは揃うが、同じフェーズ内の順序は保証されないので、OnSimulate 冒頭の `Sleep(0.0)` や「準備完了イベントの Await」で順序を作る。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント（digest の記述。節 2・3 の実機確認はその旨を併記）

## 問題 / 背景
- Scene Graph の component 間で、**同じフェーズの中でどれが先に呼ばれるか**は保証されない。依存先（プレイヤー管理など）がまだ準備できていないことがある。
- `OnReceive` は suspends でないので、その中で待てない。
- `OnSimulate` は component の除去・セッション終了でキャンセルされる。

## 解決策

### 0. 公開フックの順序と保証
`OnAddedToScene` → `OnBeginSimulation` → `OnSimulate<suspends>` → `OnEndSimulation` → `OnRemovingFromScene` の順。
- **OnSimulate のタスクは OnEndSimulation の前にキャンセルされる**。つまり OnSimulate 冒頭の `defer` が先、OnEndSimulation が後。両方で後始末するなら「defer が先」と覚える。
- OnEndSimulation は OnBeginSimulation を済ませた component にだけ、OnRemovingFromScene は OnAddedToScene を済ませた component にだけ呼ばれる（通った段階の逆フックだけが呼ばれる）。
- OnAddedToScene が終わったあとなら、シーン内の component をクエリしてよい（digest の説明）。
- 上の順序、「OnSimulate は OnEndSimulation の前にキャンセル」「通った段階の逆フックだけが呼ばれる」は、digest の `component` のコメントに書かれている。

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

### 1. 各フックの責務
| フック | やること |
|---|---|
| `OnBeginSimulation` | 先頭で `(super:)OnBeginSimulation()`。購読・マテリアル設定・タグ付け・entity 生成などの同期処理。外部リソース（裏で動く物の生成）もここで作る |
| `OnSimulate<suspends>` | 待ち・ループ。冒頭の `defer:` を後始末フックとして使う |
| `OnReceive` | 条件チェックと `event.Signal()` のみ。戻り値は原則 `false` |
| `OnEndSimulation` | `Cancel()` / `RemoveFromParent()` / `RemoveTag` をしてから最後に `(super:)OnEndSimulation()`。OnBeginSimulation で作った外部リソースもここで解放 |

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

### 2. 子孫への初期状態送信・動き出しは1フレーム待つ
`OnSimulate` の最初で `Sleep(0.0)` してから SendDown / 移動を始める。同じ entity の見た目 component などが揃う前に送ると最初の知らせを取りこぼす。

- **実行時に作った entity（プレハブなど）を `OnBeginSimulation` の中で `SetGlobalTransform` で動かさない**（確認済み（v43.00））。プレハブから人ごとに作った体を、根の component の `OnBeginSimulation` で持ち主の位置（遠く離れた場所）へ動かしたら、子の entity（見た目のメッシュ）は作られた場所に残り、そのずれを保ったまま以後の移動に付いてきた（＝見た目が見えない）。移動を `OnSimulate` の `Sleep(0.0)` の後（1 フレーム後）にしたら、子は正しく付いてきた。
- 子の `GetGlobalTransform` は、親を動かしたのと同じフレームでは古い値を返す（0.5 秒後には新しい値）。動かした直後に子の位置を確かめるときは 1 フレーム以上待つ。

### 3. 同時に追加した component の段階の揃い方
- 1 回の `AddComponents` / `AddEntities` に入れたものは、**フェーズごとに足並みを揃えて進む**（全員の初期化 → 全員の OnAddedToScene → 全員の OnBeginSimulation）。C1 の OnBeginSimulation の中では、C2 は少なくとも OnAddedToScene まで済んでいる（digest の `AddComponents` のコメントに同じ 3 段の規則がある）。
- 保証されないのは「同じフェーズ内の呼び出し順」。
- フックの中で `GetComponent[T]` した相手は、**同じフェーズまで進んでいるとは限らない**。同じ `AddComponents` の配列で、尋ねる側を先に並べると、OnBeginSimulation の中で GetComponent した相手は `IsSimulating[]` が失敗した（まだ開始前）。相手を先に並べると開始済みだった（確認済み（v43.00））。
  - digest の `GetComponent` のコメント（「AddedToScene / BeginSimulation のフェーズ中に呼ぶと、相手を同じフェーズまで進めてから返す」）とは違う結果だった。実機を正とする。
  - 配列の並び順で結果が変わるので、並び順に頼らない。フックの中で取った兄弟 component からは設定値を読む程度にとどめ、相手の購読・初期化が済んでいる前提の処理は OnSimulate の `Sleep(0.0)` の後で行う。

### 4. 依存先の初期化を待つ: 固定 Sleep より「準備完了イベントを Await」
- 依存先 Manager の初期化後でないとプレイヤー別データを引けないケースで、`Sleep(0.1)` を挟んで順序を作る実装がよくある（実用的だがタイミング依存）。
- より堅牢なのは、依存先が公開する「プレイヤー準備完了」event を Await すること。新規実装はこちらにする。
- 依存が複数あるときは「依存ごとの完了 event を登録 → 全部を Await してカウンタが 0 になったら Ready を Signal」する集約役を 1 つ置く。あとから Await しても取りこぼさないよう、Ready は「済んだかどうか」の var と組で持つ。未検証。

### 5. OnEndSimulation が呼ばれない場合の扱い（要確認）
- ある実装は「OnEndSimulation は UEFN が呼ばない場合があるので fallback 扱い」とし、ラウンド終了など別経路でも後始末している。
- 別の実装は OnEndSimulation と OnSimulate の defer を主な後始末として一貫使用し、問題は起きていない。
- digest の `OnEndSimulation` のコメントでは、OnEndSimulation は **OnBeginSimulation を済ませた component にだけ**呼ばれる。シミュレーションが終わる条件は「エクスペリエンスのリセット」と「親 entity がシーンから外されたとき」。「呼ばれない」という記録は、Begin まで到達しなかった component だった可能性があるが、確かめていない。UEFN のセッション終了時にも必ず呼ばれるかは決着していない。
- 当面は「ラウンド寿命のものはラウンド終了で、シミュレーション寿命のものは OnEndSimulation と defer の両方で」片付ける（冪等にしておく）。Begin 前に外れうる component は、後始末を OnRemovingFromScene 側にも置く。

### 6. component は作った entity から動かさない
- component を別の entity へ移すことは v44.00 でサポート外と明記され（digest（v44.00））、v44.00 ではエラーログが出るだけで、将来のバージョンで禁止されるとリリースノート（v44.00）で告知されている（[OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md) の 6）。component は作った entity から動かさない。v43.12 までは、component の entity 間の移動に制限の記述は無かった。
- entity の親の付け替え（`AddEntities` で別の親へ）はこれとは別の話。

### 7. 初期化で取ってよいもの・spawn したタスクの寿命・再構築後の古い参照
- `OnBeginSimulation` / `OnSimulate` で取るのは自分の entity と子孫だけにし、他は開始後に取る。`OnBeginSimulation` から spawn したループは component 終了後も動いて "not valid (pending kill)" になるので `OnSimulate` で回す。再構築で古くなる参照、定期見張りは [InitializationAndSelfHealing](InitializationAndSelfHealing.md)。
- 既に外れた component の一覧をあとから触るタスクは、`IsInScene` の確認と終了印で止める（[InitializationAndSelfHealing](InitializationAndSelfHealing.md) の 4）。v44.00 では entity 版の `(entity).IsInScene[]` も入った（`@available{4400}`。digest（v44.00））。entity への参照を持ち続けるタスクは、entity が自分か祖先ごとシーンから外れたかをこれで確かめられる。v43.12 までは component の `IsInScene` で確かめていた。

## アンチパターン
- OnReceive の中で Sleep / Await しようとする（できない）。
- OnBeginSimulation で依存先 component がもう初期化済みだと仮定する（v43.00 で、同じバッチの相手がまだ開始前の段階で返ることを確認）。
- OnEndSimulation の中で「defer はまだ走っていない」と仮定する（defer が先）。
- `(super:)` 呼び出しを忘れる。

## 関連
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [InitializationAndSelfHealing](InitializationAndSelfHealing.md)
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md)
