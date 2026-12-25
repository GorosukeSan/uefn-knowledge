# PCG と Scene Graph（PCG は見た目、ロジックは別の entity）

> 要約: PCGで作ったentityにVerseのcomponentを付けたら、作り直しで消えた、とならないように、PCGとScene Graphの組み合わせ方を紹介します。
> 対象: UEFN v44.10

## 先に結論
v43でUEFNにPCG（プロシージャル生成）が入って、レベルの見た目を量産できるようになりました。Scene Graphと組み合わせるなら、PCGは見た目だけを作るのがオススメです。ロジック（Verseのcomponent）はPCGの生成物に付けず、別のentityに置きます。

というのも、PCGの生成物は作り直し（Regenerate）のたびに全部消えて、作り直されるからです。手で足したcomponentや@editableの値は残りません。

ほかにも、「アクター」と「entity」で作れる条件が違っていて、Fortniteの組み込みメッシュではentityを作れません。ノードの座標はデフォルトでワールド基準なので、ボリュームを動かしても生成物が付いてきません。PCGグラフをMCPやエディタで組む前に、この辺りを知っておきましょう。

## 組み合わせ方

### 1. PCGでentityを作れるのは「プロジェクトに読み込んだメッシュ」だけ
「スタティックメッシュエンティティを追加」を使うと、レベル直下にentityと`transform_component`、メッシュcomponentができます。v44.10では、このノードが`Spawn Static Mesh Entities`に置き換わりました（4）。ここから下の1〜5は、バージョンを書いていない所はv43.00で見た結果です。

使えるのは、プロジェクトに読み込んだメッシュ（Assets digestに`mesh_component`のクラスが生成されるもの）だけです。Fortniteに最初から入っているメッシュを指定すると、「メッシュに対応するVerseクラスがありません」という警告が出て、何も作られません。エラーではないので、見落としやすいです。

Fortniteのプロップ（GrayBoxなど）を置きたいなら、「アクターをスポーン」でクラスを直接指定できます。ただし置かれるのはアクターなので、Scene Graphの探索やcomponentの対象にはなりません。

| 置きたいもの | ノード | 結果 |
|---|---|---|
| 読み込んだメッシュのentity | スタティックメッシュエンティティを追加 | entityができます |
| Fortnite組み込みメッシュのentity | スタティックメッシュエンティティを追加 | 警告だけで何もできません |
| Fortniteのプロップ | アクターをスポーン | アクターができます（entityではありません） |

### 2. 生成物に手で何かを足さない
PCGが作ったentityにも、エディタ上ではEntityToolset.AddComponentで自作のVerse componentを付けて、@editableの値を書き込めます。ただ、Regenerate（ExecuteGraphInstanceの再実行）をすると、entityは全部消えて新しいIDで作り直されます。せっかく付けたcomponentも値も残りません。

なので、ゲームの判定・状態・イベントを持つcomponentは、PCGと関係のない別のentityに置いてください。手置きでも、Verseで実行時に生成するのでも大丈夫です。

どうしても生成物ごとにcomponentが要る場合は、PCGのノード（コンポーネントを追加など）で毎回付ける形にします。こうすれば、作り直しても同じ結果になります。

また、生成物のentityのIDや名前は、VerseやMCPの設定・記録から参照しないでください。作り直しで変わります。

### 3. Scene GraphのentityをPCGの入力にする
逆に、PCGがentityを読むのはうまくいきます。「エンティティ データを取得」（dataSource = All、PointPerEntity、componentClassに自作のcomponent）を使うと、そのcomponentを持つentityだけを点として読めます。3個中、componentを付けた1個の位置にだけ小道具が置かれました。

向きは「ロジックのentity → PCG」にそろえましょう。ロジック側のentityに目印のcomponentを付けておいて、PCGはそれを読んで見た目を飾る、という形です。

### 4. ツールの注意
「ポイントを作成」や「ポイントグリッドを作成」の座標は、デフォルトでワールド基準（coordinateSpace = World）です。`LocalComponent`にしないと、ボリュームを動かしても点が動かず、生成物が原点に重なります。

生成物はPCGボリュームのアウトライナーフォルダに入らず、ルートに出ます。フォルダ分けは生成の後でできますが、作り直すたびにやり直しです。PCGボリュームを消すと生成物も一緒に消えます。ExecuteGraphInstanceをもう一度実行すると、前の生成物は消えて作り直されます。

グラフのパラメータ（Get Graph Parameter）で、ノードの設定を上書きすることもできます。例えば、ブール値でブランチを切り替えて、辺ごとに柵とアーチを出し分けられます。

v44.10の「スタティックメッシュエンティティをスポーン」（Spawn Static Mesh Entities）は、選んだインスタンスごとに子entityを作るノードです。子は`transform_component`とメッシュの`mesh_component`を持ちます。説明文ではエディタ専用で、リリースノートによるとv44.00までの「Add Static Mesh Entities」の置き換えです。

このノードは、v44.10の`ListNativeNodes`には出てきません。それでも、エディタのPythonから下のように`graph.add_node_of_type(unreal.PCGSpawnStaticMeshEntitiesSettings)`を呼ぶと足せます。

```python
# `graph` は読み込み済みの PCG グラフ。エディタ内 Python
import unreal

graph.add_node_of_type(unreal.PCGSpawnStaticMeshEntitiesSettings)
```

`PCGToolset.ListNativeNodes`は、ノード名をエディタの表示言語で返します。日本語エディタだと「ウェイト」や「複合定数を作成」のようになって、英語名の`Weight`を渡すとnot foundになります。

訳がずれている名前もあって、「ウェイト」はWaitノードの誤訳です。ノード名はスクリプトにハードコードせず、毎回`ListNativeNodes`の結果から取りましょう。

それと、AssetToolset.FindAssetsではFortniteのStaticMeshがほとんど出てきません。GetDependenciesも、Fortniteのアセットには使えません。

### 5. 公開・性能
作ったPCGグラフをValidateAssetsにかけたところ、警告もエラーも0件でした（v43.00）。公開する島で使う場合は、早めに一度、公開の検証を通してください。

### 6. Packed Mesh（Add Packed Mesh Entitiesノード）
Packed Meshは、1つのentity（名前は`PackedMeshEntity`。`transform_component`と`mesh_component`を持ちます）に、スタティックメッシュのインスタンスを何千個も入れる仕組みです。同じメッシュ・マテリアル・設定のものは1つのバッチにまとまり、バッチごとに1つのインスタンス描画になります。木・岩・小物・草のような、遊びの中で変わらない大量の景色にぴったりです。

作るときは、PCGグラフでAdd Packed Mesh Entities（Spawnerのカテゴリ）にポイントをつなぎ、Mesh Selectorを決めてGenerateします。SimpleはMeshesのリストからランダムに、By Attributeはポイントの属性で選びます。作り直しはGenerate、消すのはCleanupです。専用のアセットにはならないので、Content Browserには出ません。

使えるのは、Verseクラスを持つメッシュだけです（プロジェクトに入れたメッシュと、Scene Graphのmesh_componentの組み込み形状）。Fortniteのアセットは使えません。取り込んだ直後は、1回Verseをビルドしてクラスを作ってください。クラスがないメッシュは、警告`Invalid asset component class ...`が出て飛ばされます。

カスタムのマテリアルは、UsageのUsed with Instanced Static Meshesをオンにしないと、デフォルトのマテリアルで描かれます。

Verseの`Enable()` / `Disable()` / `Visible` / `Collidable` / `Queryable` / `CanAffectNavigation`は全体に効きます（Disableすると描画も当たり判定も消えます）。1つのentityなのでまるごと読み込まれて、World Partitionではストリーミングされません。

v44.10時点では、次のことができません。

- 中の1個だけを選択・移動・追加・削除すること（グラフを変えて作り直します）。
- ヒットの結果から個々のメッシュを知ること（指すのはpacked meshのentityです）。
- packed mesh自身の`EntityEnteredEvent` / `EntityExitedEvent`を受け取ること（イベントが呼ばれません）。
- 実行中に動かすこと（全バッチを作り直すので、動かさないでください）。
- ゲーム中に走るPCGで作ること（生成できるのは編集中だけです）。
- 1ノードで2つ以上作ること（PCGコンポーネントのIs Partitionedがオンなら、パーティションごとに1つです）。

当たり判定は、デフォルトではコリジョンを持つメッシュすべてに付きます。メモリは1個ごとに使うので、草や花はCollidableとQueryableをオフにしましょう（この2つは当たり判定を消すだけで、足すことはできません）。ナビゲーションへの影響は、デフォルトでオフです。なお、Visibleをオフにしても当たり判定は残ります。

既知の問題もあります。packed meshのentityがレベルで唯一のentityだと保存されないので、保存前に別の空のentityを足してください。組み込みの球・円柱・円錐を使うと、レベルの検証が`/Engine/EngineMaterials/DefaultMaterial`の参照で落ちます。立方体か自作のメッシュを使いましょう。

出典: https://dev.epicgames.com/documentation/fortnite/packed-meshes

### 7. LLMでPCGを組む進め方
セッションの最初に、LLMへPCGのスキル`Skill_PCGGraphGeneration`を読ませてください。スキルはプロジェクトのアセットで、`ToolsetRegistry.AgentSkillToolset`の`ListSkills` / `GetSkills`で読みます。読ませないと、PCGの概念の誤解や複雑化、ノードやパラメータの誤用が起きると、公式に書かれています。

必要に応じて、次のスキルも足します。

| スキル | 使う場面 |
|---|---|
| `Skill_PCGShapeGrammarDefinition` | ファサードなど、決まった規則でモジュールを並べるとき |
| `Skill_PCGMeshPartition` | メッシュ地形へPCGで書くとき |
| `Skill_PCGInstancingOnMeshActor` | メッシュの表面に細かい物を散らすとき |
| `Skill_PCGBiomeCore` | バイオームの新規作成 |
| `Skill_PCGBiomeCoreRefinement` | 何も生成されないときの点検 |
| `Skill_PCGAssetZoo` | アセットを格子に並べて見るとき |
| `Skill_InstantLevelOperations` | グラフを作らずに行う、1回限りの一括操作 |

進め方としては、例のグラフ（`Epic > PCG > SampleContent`と`Epic > PCG > Primitives > Examples`）を参照させて、近いものを複製して直します。使うアセットやアクターは、先に選んでから頼みましょう。実行前に計画とノード一覧を出させて、少しずつ実行しながら途中で止めます。

大きなグラフ・大量のデータ・広いアセット調査のような重い操作は、1グラフずつ、点の属性は名前と範囲を指定して頼みます。

属性の確認はData Viewです（v44.00の一覧では`PCGToolset.GetNodeDataView`）。ノード1つの、前回実行の出力を返してくれます。最初の呼び出しは検査を有効にするだけなので、グラフをもう一度走らせてから読んでください。ループなど、複数回走るノードには対応していません。

出典: https://dev.epicgames.com/documentation/fortnite/working-with-pcg-and-llms-using-uefn-mcp-for-fortnite

## やりがちな失敗
- PCGの生成物のentityに手でVerse componentを付けて、そこにゲームのロジックを置く（Regenerateで消えます）。
- Fortnite組み込みメッシュで「スタティックメッシュエンティティを追加」を使い、何もできていないのに気付かない（警告だけです）。
- 「アクターをスポーン」で置いた物をentityだと思って、Scene Graphの探索で見つけようとする。
- 座標空間をWorldのままにして、ボリュームを動かせば生成物も動くと思う。
- 生成物のIDや名前を、設定や記録に書き残す。

## 関連
- [ロジックと見た目の分離](../02_SceneGraphDesign/LogicVisualSeparation.md)（PCGに限らない、分け方の原則）
- [MCPでできること / できないこと](McpCapabilityMatrix.md)（PCGの可否の早見表）、[MCPのentity / アクター / アセット操作の癖](McpEntityAndActorQuirks.md)
- v44.10時点の公式ドキュメントでは、PCGにVerseのAPIはなく、エディタだけで動かします（https://dev.epicgames.com/documentation/fortnite/procedural-content-generation-overview-for-uefn）
