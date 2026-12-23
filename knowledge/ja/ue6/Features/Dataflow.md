# UE6 の Dataflow: アセットをノードで組み立てる・Python / MCP から操作する

> 要約: DataflowのグラフをPythonやMCPで組んだのに中身が空になる、という場合の原因と、静的メッシュをVoronoi破壊する手順を紹介します。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認（エディタで確認した所はその場に記載）

## 何をするものか

PCGがレベルに物を置く道具なのに対して、Dataflowは**アセットの中身**を作る道具です。メッシュや属性、シミュレーション設定などを、ノードのグラフで組み立てます。Geometry CollectionやCloth Assetが代表的な対象です。

| 対象 | プラグインの状態 |
|---|---|
| Dataflowエディタ本体 | 既定で有効 |
| Geometry Collection（破壊） | Beta |
| Cloth Asset | 別プラグイン |
| Flesh、GeometryDataflow、StrokeField、Mutable連携 | Experimental |
| ボリューム（SDF、Volume Texture） | 別プラグイン |

Skeletal Meshなどには、グラフを後付けする形で使えます。

## 使い方

### 考え方

グラフには2種類あります。**構築グラフ**はエディタでアセットを作るためのもので、ゲーム実行時には走らないのが基本です。**シミュレーショングラフ**の方は、毎フレーム物理側で評価されます。

そして、結果をアセットに書き込むのは**終端ノード（Terminal）**だけです。

### スクリプトから操作する

`DataflowScriptingSubsystem`の関数は、PythonとMCPツールの両方で使えます。MCPのツールセット名は`DataflowEditor.DataflowScriptingSubsystem`です。

| 分類 | 関数の例 |
|---|---|
| アセット | `create_dataflow`、`create_asset_with_dataflow`、`list_dataflow_templates` |
| 調査 | `list_node_types`、`get_node_type_info`、`get_graph_info` |
| 編集 | `add_node`、`set_node_properties`、`add_link`、`add_variable`、`add_graph`（サブグラフ） |
| インスタンス | `set_dataflow_terminal`、`set_variable_override` |

指定するときは、グラフはメインが`""`で、サブグラフは名前を渡します。ピンは`"ノード名.ピン名"`の形です。ノード名は表示名とは別なので気をつけてください。

ノードの型はstruct名（`FVoronoiFractureDataflowNode_v2`など）で、`Variable/<名前>`や`SubGraph/<名前>`も使えます。値はUnrealのテキスト形式で、`"1.5"`、`"(X=1.0,Y=0.0,Z=0.0)"`のように書き、アセットは`"/Game/...X.X"`で指定します。

### テンプレートで静的メッシュを破壊する

```python
import unreal
dfs = unreal.get_editor_subsystem(unreal.DataflowScriptingSubsystem)
gc = dfs.create_asset_with_dataflow(unreal.GeometryCollection, "/Game/GC/GC_Rock",
        "/GeometryCollectionPlugin/DataflowTemplates/DF_GC_Template_StaticMesh.DF_GC_Template_StaticMesh")
unreal.DataflowBlueprintLibrary.regenerate_asset_from_dataflow(gc, False)
unreal.EditorAssetLibrary.save_asset("/Game/GC/GC_Rock", only_if_is_dirty=False)
```

テンプレートからGeometry Collectionを作り、再生成してから保存する流れです。中身は、静的メッシュ（既定はCube）→ コレクション化 → UniformFracture → 終端、という構成になっています。

まず壊れ方を見たいだけなら、このテンプレートが手軽でオススメです。

### 自分で組む

```python
import unreal
dfs = unreal.get_editor_subsystem(unreal.DataflowScriptingSubsystem)
gc = dfs.create_asset_with_dataflow(unreal.GeometryCollection, "/Game/GC/GC_Custom", "")
df = dfs.get_dataflow_from_asset(gc)

def add(node_type, name, x):
    dfs.add_node(df, "", node_type, name, unreal.Vector2D(x, 0))

add("FStaticMeshToCollectionDataflowNode_v2", "SM", 0)
add("FDataflowGetCollectionBoundsNode", "Bounds", 300)
add("FUniformScatterPointsDataflowNode_v2", "Scatter", 600)
add("FCollectionSelectionAllDataflowNode", "SelAll", 600)
add("FVoronoiFractureDataflowNode_v2", "Voronoi", 900)
add("FGeometryCollectionTerminalDataflowNode_v2", "GeometryCollectionTerminal", 1200)

dfs.set_node_properties(df, "SM", {"StaticMesh": "/Game/Meshes/SM_Rock.SM_Rock"})
dfs.set_node_properties(df, "Scatter", {"MinNumberOfPoints": "30", "MaxNumberOfPoints": "50"})

for out_pin, in_pin in [
        ("SM.Collection", "Bounds.Collection"),
        ("Bounds.Bounds", "Scatter.BoundingBox"),
        ("SM.Collection", "SelAll.Collection"),
        ("SelAll.Collection", "Voronoi.Collection"),
        ("SelAll.Selection", "Voronoi.TransformSelection"),
        ("Scatter.Points", "Voronoi.Points"),
        ("Voronoi.Collection", "GeometryCollectionTerminal.Collection"),
        ("SM.Materials", "GeometryCollectionTerminal.Materials"),
        ("SM.InstancedMeshes", "GeometryCollectionTerminal.InstancedMeshes"),
        ("SM.RootProxyMeshes", "GeometryCollectionTerminal.RootProxyMeshes")]:
    dfs.add_link(df, out_pin, in_pin)

dfs.set_dataflow_terminal(gc, "GeometryCollectionTerminal")
unreal.DataflowBlueprintLibrary.regenerate_asset_from_dataflow(gc, False)
unreal.EditorAssetLibrary.save_asset("/Game/GC/GC_Custom", only_if_is_dirty=False)
```

ノードを追加して、プロパティを設定し、ピンをつないで、終端を指定する順番です。上から順に見ていくと、最後に再生成と保存を呼んでいるのがわかると思います。

破片の数は、保存後にアセットの`NumTransforms`タグで確かめられます。なお、終端の`InstancedMeshes`への接続は、自作グラフではまだ確認していません。

### Cloth Assetを作る

`ChaosClothAsset`用には、Skeletal Mesh / Static Mesh / USD / 空のテンプレートがあります。テンプレートから作ったら、`get_graph_info`でノード名を確かめます。そのあと取り込みノードにメッシュを設定して、再生成してください。この手順はまだ試して確認できていません。

## 仕組み

評価は、出力から必要な分だけ逆にたどって進みます。再計算されるのは、キャッシュが古いノードだけです。

プロパティやリンクを変えると、そのノードと下流が無効になります。ただし**Freeze**した出力は固定されるので、上流を変えても更新されません。

任意型のピンは、つないだ相手の型に決まります。型が合わない接続には、変換ノードが自動で入ります。

やり取りの中心になるのは、`FManagedArrayCollection`（グループごとに配列の属性を持つ入れ物）です。変数はアセットごとに上書きでき、サブグラフはForEachで配列の要素ごとに実行できます。

## 落とし穴

一番はまりやすいのは、スクリプトのAPIが**評価も保存もしない**ことです。`regenerate_asset_from_dataflow`を呼ぶまで、結果は空のままになります。終端ノードは`set_dataflow_terminal`で指定してあげましょう。

ノードには、同じ表示名で旧版と`_v2`があるものがあります。`get_node_type_info`の非推奨の印を見て選んでください。`FBoundingBoxDataflowNode`と`FCollectionTransformSelectionAllDataflowNode`は、5.8で非推奨です。

ピン名を間違えた場合は、エラー文にそのノードのピン一覧が出ます。任意型の未接続の出力は既定の型になるので、先に`set_pin_type`で決めておくと安心です。

もしノードが一覧に出ない場合は、対象のプラグインが有効か確かめます。

また、評価は同期でゲームスレッドを止めます。重いグラフを何度も再生成すると、エディタがしばらく固まります。

Dataflowはエディタ機能で、UEFNのVerseやデバイスには出てきません。UEFNで使えるかはまだ確認していないので、使える前提にはしないでください。

## 確認したこと
- エディタで確認: テンプレートで静的メッシュを破壊する手順。
- エディタで確認: 自分で組むグラフの接続が動くこと。ただし終端の`InstancedMeshes`の1本は、自作グラフでは未検証です。
- エディタで確認: `regenerate_asset_from_dataflow`を呼ぶまで結果が空なこと、ピン名を間違えるとピン一覧が出ること。
- エディタで確認: `FBoundingBoxDataflowNode`と`FCollectionTransformSelectionAllDataflowNode`が5.8で非推奨なこと。
- 未検証: Cloth Assetを作る手順と、UEFNで使えるかどうか。

## 関連

- [PCG](PCG.md)
- [Scene Graph ProjectSetup](../SceneGraph/ProjectSetup.md)
