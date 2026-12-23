# StateTree: 階層ステートマシンの仕組みと Python での組み立て

> 要約: UE6のStateTreeで「勝手にルートから選び直される」「送ったイベントが消える」と困る人向けに、動き方と、Pythonでの組み立て方をまとめています。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

StateTreeは階層型のステートマシンです。状態を木に並べて、条件と遷移で切り替えます。AI、ドアなどのギミック、Massのエンティティに使います。

| プラグイン | 中身 |
|---|---|
| StateTree | 本体とエディタ |
| GameplayStateTree | `UStateTreeComponent` / AI用コンポーネント、Move Toなどのタスク（既定で無効） |
| StateTreeToolset | AIツール（Experimental、エディタ専用、既定で無効） |

使える場所とノードは**スキーマ**が決めます。アクタ用のComponent、AI Component、Massエンティティ用のMass Behaviorがあります。AI Componentは`AIController`も使え、Move Toが使えるのはここだけです。Mass BehaviorではBPノードは使えないとみられます。

| 部品 | 役割 |
|---|---|
| State | 状態。子を持てる。別アセットへのリンクもできる |
| Task | 状態がアクティブな間に動く。戻り値で状態が完了する |
| Condition / Consideration | 入れるかの判定 / Utilityの点数 |
| Global Task / Evaluator | ツリー全体で動く |
| Transition | 完了、Tick、イベント、デリゲートをきっかけに移る |
| Property Binding | ノードの入出力をつなぐ |

組み込みノードには、Delay、Debug Text、別ツリーの並行実行、Move To、環境クエリ、数値・タグ・オブジェクトの比較などがあります。足し引きやActorの位置を取るProperty Functionもあります。

## Pythonでアセットを作る

```python
import unreal

factory = unreal.StateTreeFactory()
factory.set_editor_property("state_tree_schema_class", unreal.StateTreeComponentSchema)
tree = unreal.AssetToolsHelpers.get_asset_tools().create_asset(
    "ST_Door", "/Game/AI", unreal.StateTree, factory)

editor_data = unreal.StateTreeEditorData.get_editor_data(tree)
root = editor_data.sub_trees[0]
closed = root.add_child_state("Closed", unreal.StateTreeStateType.STATE)

delay = unreal.find_object(None, "/Script/StateTreeModule.StateTreeDelayTask")
closed.add_task(delay)

result = unreal.get_editor_subsystem(unreal.StateTreeEditingSubsystem).compile_with_result(tree)
```

ドア用のStateTreeを作って、Closed状態にDelayタスクを足し、コンパイルする例です。個々の呼び出しは確認していますが、通しての実行は未検証です。

組み込みのタスクや条件は`unreal.`の型に出てこないので、`find_object`でScriptStructを取ってあげます。タスクの値は`get_node_instance_data`で取り出し、書き換えてから`set_node_instance_data`で戻します。

遷移は`set_editor_property`では書けません。`import_text`で書いて`transitions`に入れます。MCPのToolsetでは状態の編集とコンパイルはできますが、アセットの新規作成、遷移、バインドのツールはありません。

## C++のタスクを書くとき

インスタンスデータのUPROPERTYは、`Category`で役割が決まります。

- `Input`: バインドが必須です。未接続はコンパイルエラーになります。
- `Output`: 出力。
- `Context`: スキーマのコンテキストに型で自動接続します。
- それ以外: 定数か任意のバインドです。

非同期で終わるタスクは、`MakeWeakExecutionContext()`を保持しておき、コールバックから`FinishTask`します。

## どの順で動くのか

Tickは、タスクの更新、遷移の処理の順に進みます。遷移の再選択は1回のTickで最大5回です。遷移は優先度順で、同じTickなら葉から根へ評価します。完了の遷移は、完了した状態から上へ探していきます。

状態の選び方は、子を順に試す（既定）、ランダム、Utility最高、Utilityの重み付き抽選、遷移に従う、などから選べます。Componentスキーマは、Tickの間引き（スリープ）が既定で有効です。

PIEでは、2つの状態をDelayと完了の遷移で往復できました。クライアント構成では、サーバーとクライアントの両方で開始して動きます。`stop_logic`のあとの状態は`Unset`です。

## ルートに戻る・イベントが消える

**完了の遷移が無い葉が完了すると、ルートから選び直します。** 選べなければFailedで止まります。

もう1つ注意したいのが、**イベントは遷移処理の後に捨てられる**ことです。次のTickには残りません。キューは64件までです。

## そのほかの落とし穴

`StateCompleted`は、条件付きの遷移で抜けたときは呼ばれません。後始末は`ExitState`に書いてください。条件ノードのインスタンスデータは共有なので、書き換えないようにします。

遅延付き遷移は最大25秒で、完了の遷移には付けられません。`SetStateTree`は実行中だと無視されるので、先に`StopLogic`を呼びます。外で値を変えても反映が遅いときは、イベントを送るか、スケジュールTickを拒否にしてみてください。

Pythonから「今の状態名」は読めません。ログの`LogStateTree`を`Log`にすると、Enter / Exitが出るので、こちらで追いかけましょう。

UE6のStateTreeの公開ヘッダに、6.0の新しい非推奨は見当たりません。旧挙動に戻したい場合は、CVarの`StateTree.TickGlobalNodesFollowingTreeHierarchy`、`StateTree.GlobalTasksCompleteOwningFrame`、`StateTree.SelectState.*`があります。

## 確認したこと
- エディタで確認: Pythonの個々の呼び出し、PIEでの往復と`stop_logic`、ログでEnter / Exitが出ること。
- 未検証: Pythonの例を通して実行すること。
- ソースで確認: 上に挙げていない内容。

## 関連
- [SmartObjects](SmartObjects.md)
- [Mass](Mass.md)
- [GameplayAbilities](GameplayAbilities.md)
