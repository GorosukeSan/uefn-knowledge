# PCG と Scene Graph（PCG は見た目、ロジックは別の entity）

> 要約: PCGで作ったentityにVerseのcomponentを付けたら、作り直しで消えた、とならないように、PCGとScene Graphの組み合わせ方を紹介します。
> 対象: UEFN v44.10（4 の Spawn Static Mesh Entities だけ。1〜5 のほかの項目は v43.00） ／ 確かさ: 片側だけ確認（公開・性能は未検証。6・7 は公式ドキュメントだけ）

## 先に結論
v43でUEFNにPCG（プロシージャル生成）が入って、レベルの見た目を量産できるようになりました。Scene Graphと組み合わせるなら、PCGは見た目だけを作るのがオススメです。ロジック（Verseのcomponent）はPCGの生成物に付けず、別のentityに置きます。

というのも、PCGの生成物は作り直し（Regenerate）のたびに全部消えて、作り直されるからです。手で足したcomponentや@editableの値は残りません。

ほかにも、「アクタ」と「entity」で作れる条件が違っていて、Fortniteの組み込みメッシュではentityを作れません。ノードの座標は既定でワールド基準なので、ボリュームを動かしても生成物が付いてきません。PCGグラフをMCPやエディタで組む前に、この辺りを知っておきましょう。

## 組み合わせ方

### 1. PCGでentityを作れるのは「プロジェクトに読み込んだメッシュ」だけ
「スタティックメッシュエンティティを追加」を使うと、レベル直下にentityと`transform_component`、メッシュcomponentができます。v44.10では、このノードが`Spawn Static Mesh Entities`に置き換わりました（4）。ここから下の観察は、v43.00の古いノードのものです。

使えるのは、プロジェクトに読み込んだメッシュ（Assets digestに`mesh_component`のクラスが生成されるもの）だけです。Fortniteに最初から入っているメッシュを指定すると、「メッシュに対応するVerseクラスがありません」という警告が出て、何も作られません。エラーではないので、見落としやすいです。

Fortniteのプロップ（GrayBoxなど）を置きたいなら、「アクタをスポーン」でクラスを直接指定できます。ただし置かれるのはアクタなので、Scene Graphの探索やcomponentの対象にはなりません。

| 置きたいもの | ノード | 結果 |
|---|---|---|
| 読み込んだメッシュのentity | スタティックメッシュエンティティを追加 | entityができます |
| Fortnite組み込みメッシュのentity | スタティックメッシュエンティティを追加 | 警告だけで何もできません |
| Fortniteのプロップ | アクタをスポーン | アクタができます（entityではありません） |
| プレハブ（entityクラス） | ターゲットエンティティを作成 | 未検証 |

### 2. 生成物に手で何かを足さない
PCGが作ったentityにも、エディタ上ではEntityToolset.AddComponentで自作のVerse componentを付けて、@editableの値を書き込めます。ただ、Regenerate（ExecuteGraphInstanceの再実行）をすると、entityは全部消えて新しいIDで作り直されます。せっかく付けたcomponentも値も残りません。

なので、ゲームの判定・状態・イベントを持つcomponentは、PCGと関係のない別のentityに置いてください。手置きでも、Verseで実行時に生成するのでも大丈夫です。

どうしても生成物ごとにcomponentが要る場合は、PCGのノード（コンポーネントを追加など）で毎回付ける形にします。こうすれば、作り直しても同じ結果になります。

また、生成物のentityのIDや名前は、VerseやMCPの設定・記録から参照しないでください。作り直しで変わります。

ちなみに、実行時にVerseから`FindDescendantComponents`やタグでPCG製のentityを見つけられるかは、まだ確認していません。

### 3. Scene GraphのentityをPCGの入力にする
逆に、PCGがentityを読むのはうまくいきます。「エンティティ データを取得」（dataSource = All、PointPerEntity、componentClassに自作のcomponent）を使うと、そのcomponentを持つentityだけを点として読めます。3個中、componentを付けた1個の位置にだけ小道具が置かれました。

向きは「ロジックのentity → PCG」にそろえましょう。ロジック側のentityに目印のcomponentを付けておいて、PCGはそれを読んで見た目を飾る、という形です。

### 4. ツールの注意
「ポイントを作成」や「ポイントグリッドを作成」の座標は、既定でワールド基準（coordinateSpace = World）です。`LocalComponent`にしないと、ボリュームを動かしても点が動かず、生成物が原点に重なります。

生成物はPCGボリュームのアウトライナーフォルダに入らず、ルートに出ます。フォルダ分けは生成の後でできますが、作り直すたびにやり直しです。PCGボリュームを消すと生成物も一緒に消えます。ExecuteGraphInstanceをもう一度実行すると、前の生成物は消えて作り直されます。

グラフのパラメータ（Get Graph Parameter）で、ノードの設定を上書きすることもできます。例えば、ブール値でブランチを切り替えて、辺ごとに柵とアーチを出し分けられます。

v44.10の「スタティックメッシュエンティティをスポーン」（Spawn Static Mesh Entities）は、選んだインスタンスごとに子entityを作るノードです。子は`transform_component`とメッシュの`mesh_component`を持ちます。説明文ではエディタ専用で、リリースノートによるとv44.00までの「Add Static Mesh Entities」の置き換えです。

このノードは、v44.10の`ListNativeNodes`には出てきません。それでも、エディタのPythonから下のように`graph.add_node_of_type(unreal.PCGSpawnStaticMeshEntitiesSettings)`を呼ぶと足せました。組み込みメッシュで何も作られない制限が同じかは、まだ確認していません。

```python
# 断片（`graph` は読み込み済みの PCG グラフ。エディタ内 Python）
import unreal

graph.add_node_of_type(unreal.PCGSpawnStaticMeshEntitiesSettings)
```

`PCGToolset.ListNativeNodes`は、ノード名をエディタの表示言語で返します。日本語エディタだと「ウェイト」や「複合定数を作成」のようになって、英語名の`Weight`を渡すとnot foundになります。

訳がずれている名前もあって、「ウェイト」はWaitノードの誤訳です。ノード名はスクリプトにハードコードせず、毎回`ListNativeNodes`の結果から取りましょう。

それと、AssetToolset.FindAssetsではFortniteのStaticMeshがほとんど出てきません。GetDependenciesも、Fortniteのアセットには使えません。

### 5. 公開・性能
作ったPCGグラフをValidateAssetsにかけたところ、警告もエラーも0件でした。ただ、実験的機能として公開がブロックされるかは、公開の検証をしていないので分かりません。公開する島で使う場合は、一度公開の検証を通してください。生成物がメモリや性能にどう影響するかも、まだ確認していません。

### 6. Packed Mesh（Add Packed Mesh Entitiesノード。公式ドキュメント）
Packed Meshは、1つのentity（名前は`PackedMeshEntity`。`transform_component`と`mesh_component`を持ちます）に、静的メッシュのインスタンスを何千個も入れる仕組みです。同じメッシュ・マテリアル・設定のものは1つのバッチにまとまり、バッチごとに1つのインスタンス描画になります。木・岩・小物・草のような、遊びの中で変わらない大量の景色にぴったりです。

作るときは、PCGグラフでAdd Packed Mesh Entities（Spawnerのカテゴリ）にポイントをつなぎ、Mesh Selectorを決めてGenerateします。SimpleはMeshesのリストからランダムに、By Attributeはポイントの属性で選びます。作り直しはGenerate、消すのはCleanupです。専用のアセットにはならないので、Content Browserには出ません。

使えるのは、Verseクラスを持つメッシュだけです（プロジェクトに入れたメッシュと、Scene Graphのmesh_componentの組み込み形状）。Fortniteのアセットは使えません。取り込んだ直後は、1回Verseをビルドしてクラスを作ってください。クラスがないメッシュは、警告`Invalid asset component class ...`が出て飛ばされます。

カスタムのマテリアルは、UsageのUsed with Instanced Static Meshesをオンにしないと、既定のマテリアルで描かれます。

Verseの`Enable()` / `Disable()` / `Visible` / `Collidable` / `Queryable` / `CanAffectNavigation`は全体に効きます（Disableすると描画も当たりも消えます）。1つのentityなのでまるごと読み込まれて、World Partitionではストリーミングされません。

v44.10時点では、次のことができません。

- 中の1個だけを選択・移動・追加・削除すること（グラフを変えて作り直します）。
- 当たりの結果から個々のメッシュを知ること（指すのはpacked meshのentityです）。
- packed mesh自身の`EntityEnteredEvent` / `EntityExitedEvent`を受け取ること（発火しません）。
- 実行中に動かすこと（全バッチを作り直すので、動かさないでください）。
- ゲーム中に走るPCGで作ること（生成できるのは編集中だけです）。
- 1ノードで2つ以上作ること（PCGコンポーネントのIs Partitionedがオンなら、パーティションごとに1つです）。

当たりは、既定では当たりを持つメッシュ全部に付きます。メモリは1個ごとに使うので、草や花はCollidableとQueryableをオフにしましょう（この2つは当たりを消すだけで、足すことはできません）。ナビゲーションへの影響は、既定でオフです。なお、Visibleをオフにしても当たりは残ります。

既知の問題もあります。packed meshのentityがレベルで唯一のentityだと保存されないので、保存前に別の空のentityを足してください。組み込みの球・円柱・円錐を使うと、レベルの検証が`/Engine/EngineMaterials/DefaultMaterial`の参照で落ちます。立方体か自作のメッシュを使いましょう。

出典: https://dev.epicgames.com/documentation/fortnite/packed-meshes

### 7. LLMでPCGを組む運用（公式ドキュメント）
セッションの最初に、LLMへPCGのスキル`Skill_PCGGraphGeneration`を読ませてください。スキルはプロジェクトのアセットで、`ToolsetRegistry.AgentSkillToolset`の`ListSkills` / `GetSkills`で読みます。読ませないと、PCGの概念の誤解や複雑化、ノードやパラメータの誤用が起きると、公式に書かれています。

必要に応じて、次のスキルも足します。

| スキル | 使う場面 |
|---|---|
| `Skill_PCGShapeGrammarDefinition` | ファサードなど、規則で並ぶモジュール列 |
| `Skill_PCGMeshPartition` | メッシュ地形へPCGで書くとき |
| `Skill_PCGInstancingOnMeshActor` | メッシュの表面に細部を撒くとき |
| `Skill_PCGBiomeCore` | バイオームの新規作成 |
| `Skill_PCGBiomeCoreRefinement` | 何も生成されないときの点検 |
| `Skill_PCGAssetZoo` | アセットを格子に並べて見るとき |
| `Skill_InstantLevelOperations` | グラフを持たない1回限りの一括操作 |

進め方としては、例のグラフ（`Epic > PCG > SampleContent`と`Epic > PCG > Primitives > Examples`）を参照させて、近いものを複製して直します。使うアセットやアクタは、先に選んでから頼みましょう。実行前に計画とノード一覧を出させて、少しずつ実行しながら途中で止めます。

大きなグラフ・大量のデータ・広いアセット調査のような重い操作は、1グラフずつ、点の属性は名前と範囲を指定して頼みます。

属性の確認はData Viewです（v44.00の一覧では`PCGToolset.GetNodeDataView`）。ノード1つの、前回実行の出力を返してくれます。最初の呼び出しは検査を有効にするだけなので、グラフをもう一度走らせてから読んでください。ループなど、複数回走るノードには対応していません。

出典: https://dev.epicgames.com/documentation/fortnite/working-with-pcg-and-llms-using-uefn-mcp-for-fortnite

## やりがちな失敗
- PCGの生成物のentityに手でVerse componentを付けて、そこにゲームのロジックを置く（Regenerateで消えます）。
- Fortnite組み込みメッシュで「スタティックメッシュエンティティを追加」を使い、何もできていないのに気付かない（警告だけです）。
- 「アクタをスポーン」で置いた物をentityだと思って、Scene Graphの探索で見つけようとする。
- 座標空間をWorldのままにして、ボリュームを動かせば生成物も動くと思う。
- 生成物のIDや名前を、設定や記録に書き残す。

## 確認したこと
- 片側だけ確認（v43.00）: 1〜5の観察。ValidateAssetsの結果と、ノード名が表示言語で返ることも含みます。
- 片側だけ確認（v44.10エディタ）: PythonからSpawn Static Mesh Entitiesのノードを足せること。
- 公式ドキュメントだけ: 6と7の内容。
- 未検証: ターゲットエンティティを作成でのプレハブ配置、実行時にVerseから生成物を見つけられるか、新しいノードの組み込みメッシュの制限、公開がブロックされるか、生成物のメモリと性能への影響。

## 関連
- [02_SceneGraphDesign/LogicVisualSeparation](../02_SceneGraphDesign/LogicVisualSeparation.md)（ロジックと見た目を分ける一般原則）
- [McpCapabilityMatrix](McpCapabilityMatrix.md)（PCGの可否の早見表）、[McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)
- v44.10時点の公式ドキュメントでは、PCGにVerseのAPIはなく、エディタだけで動かします（https://dev.epicgames.com/documentation/fortnite/procedural-content-generation-overview-for-uefn）
