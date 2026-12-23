# UE6 の PCG: 主なノード・Scene Graph 連携・MCP での操作と落とし穴

> 要約: PCGで地形に物をばらまくときの基本ノードと、MCPでノードが置けない、entityが作られない、といったはまり所を紹介します。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認（エディタで確認した所はその場に記載）

## 何をするものか

PCG（Procedural Content Generation）は、ノードのグラフでレベルに物を生成する機能です。本体の`PCG`プラグインは既定で有効になっています。関連する拡張は`PCGInterops`配下の別プラグインで、こちらは既定では無効です。

| プラグイン | 内容 | 状態 |
|---|---|---|
| `PCG` | 本体 | 既定で有効 |
| `PCGEntityFrameworkInterop` | Scene GraphのentityとVerseタグ | 無効・Beta |
| `PCGGeometryScriptInterop` | Dynamic Mesh、Mesh Sampler | 無効・Beta |
| `PCGExternalDataInterop` | 外部データの読み込み | 無効・Beta |
| `PCGPythonInterop` | Pythonノード | 無効・Beta |
| `PCGToolset` | AI（MCP）向けのツールセット | 無効・Experimental |

同梱のAI向けガイドでは、ランタイム生成はUEFNでは未対応とされています。

## 使い方

### 基本の形: 地面にばらまく

```
Get Landscape Data → Surface Sampler → Transform Points → Static Mesh Spawner
```

ランドスケープの情報を取り、表面に点をまいて、位置や大きさを調整してからメッシュを置く流れです。まずはこの4つを並べてみると、PCGの動きがつかめるかと思います。

### よく使うノード

| ノード | 主な設定（既定） | 注意 |
|---|---|---|
| Surface Sampler | `PointsPerSquaredMeter` 0.1、`PointExtents` 50、`Looseness` 1 | 下の「仕組み」の密度の上限 |
| Spline Sampler | 線上か内部か、分割・距離・個数 | 閉じたスプラインの内側も埋められる |
| Create Points Grid | `CellSize` 100、座標はWorld | Worldのままだとボリュームを動かしても点が動かない |
| Density Filter | 0.5〜1.0 | 密度ノイズと組で間引く |
| Self Pruning | 大きい方を残す | 点のBoundsの重なりで判定 |
| Difference | | 「道の上に置かない」に使う |
| Transform Points | 回転0、スケール1、一様スケール | 乱数は点のSeedから |
| Static Mesh Spawner | 単一・重み付き・属性指定 | |
| Spawn Actor | 畳む / PCGのみ / そのまま | 畳むとアクタとして残らない |
| Subgraph / Loop / Branch | | 条件はグラフパラメータで |

急な斜面を外したい場合は、Normal To Density → Density Filterを使います。ムラを出すなら、Spatial NoiseかAttribute Noiseです。

もしランドスケープが無い場合は、入力なしのWorld Ray Hit QueryをSurface Samplerの`Surface`につなぎます。コリジョンのある床に、点をまけるようになります。

### MCPで組む

本体の`PCGEditor.PCGEditorSubsystem`で、グラフ作成からノードの接続、ボリューム配置、実行、中間データの確認まで操作できます。順番は次のとおりです。

1. `CreateGraph`
2. `ListNativeNodes` → `GetNativeNodeSchema`で名前とピンを確認します
3. `AddNode` → `ConnectNodePins`（型が合わなければ変換ノードが自動で入ります）
4. `SetGraphParams`で上書き用のパラメータを作ります
5. `SpawnGraphInstance` → `ExecuteGraphInstance` → 完了を待って`GetNodeDataView`

```json
{"PointsPerSquaredMeter": 0.05}
```

`AddNode`の`JsonParams`は、このようにプロパティ名をキーにしたJSONで渡します。

### entityを生成する

`PCGEntityFrameworkInterop`（と`VerseTags`）を有効にして、エディタを再起動してください。次のノードが使えるようになります。

| ノード | すること |
|---|---|
| Create Target Entity | entityを1つ作り、親（指定 → 実行ターゲット → レベルentityの順）にぶら下げる |
| Add Static Mesh Entities | 点ごとにentityとメッシュのコンポーネントを作る |
| Get Entity Data | entityをPCGの点や参照にする。Verseタグやコンポーネント型で絞れる |

Add Static Mesh Entitiesが使えるのは、**Verseのアセットリフレクション対象のメッシュだけ**です。`.uplugin`で`CanContainContent`、`CanContainVerse`、`EnableVerseAssetReflection`、`VersePath`を設定したプラグインを用意します。そのContentにメッシュを置いて、Verseをビルドしてあげます（[ProjectSetup](../SceneGraph/ProjectSetup.md)）。

もし`/Game`のメッシュを指定した場合は、警告が出て何も作られません。

## 仕組み

グラフはフレーム予算つきで非同期に実行されます。予算は`pcg.FrameTime`（ゲーム、5 ms）と`pcg.EditorFrameTime`（エディタ、15 ms）です。同じ入力と設定の結果は、キャッシュされます。

結果は、ノードのSeedとコンポーネントのSeed（既定42）の組で決まります。多くのサンプラは位置から点のSeedを作るので、ボリュームを動かすと結果も変わります。

Surface Samplerのセルは、`PointExtents`の2倍より小さくなりません。Extentsが50なら、1 m²あたり1点が上限です。もっと密にしたい場合は、Extentsを小さくします。

生成トリガーは、読み込み時、要求時、ランタイムの3種類です。大きいワールドでは、パーティションと階層生成（Change Grid Size）でセルに分けて実行します。GPU対応ノードは、続けて並べるとCPUとの転送が減ります。

6.0では、メッシュセレクタがUObjectから構造体に変わりました。そのため、旧形式の`MeshSelectorParameters`を書く手順は通らないと考えられます（まだ確認していません）。また、VerseからPCGを起動するAPIは、このソースには見当たりません。

## 落とし穴

**`AddNode`の名前は、ローカライズされた表示名です。** 日本語のエディタでは日本語名になるので、`ListNativeNodes`の戻り値をそのまま使ってください。

`PCGEntityFrameworkInterop`などの拡張ノードは、`AddNode`では置けません。代わりにPythonから置けます。

```python
import unreal
graph = unreal.load_asset("/Game/PCG/PCG_Sample")
node, settings = graph.add_node_of_type(unreal.PCGAddVerseStaticMeshComponent)
```

`add_node_of_type`にノードの型を渡すと、ノードと設定が返ってきます。

`GetNativeNodeSchema`の`default`は、実際の既定値と違うことがあります（0やfalseと出ます）。そのまま信じないようにしましょう。

`ExecuteGraphInstance`はすぐ返りますが、エディタがTickしないと処理は進みません。

再生成すると、生成したISM・アクタ・entityは消して作り直されます。手で足したコンポーネントや値は残らず、entityの名前（ID）も変わります。ロジックは生成物に付けず、別のentity側に置いてあげましょう。

`SpawnGraphInstance`のボリュームの実寸は、200 cm × Scaleです。(25, 25, 10)なら、50 m × 50 m × 20 mになります。

`SetGraphAutomaticRegenerationPaused`で自動再生成を止めた場合は、途中で失敗しても元に戻してください。

## 確認したこと
- エディタで確認: ランドスケープが無いときにWorld Ray Hit QueryをSurface Samplerにつなぐと、コリジョンのある床に点をまけること。
- エディタで確認: `PCGEntityFrameworkInterop`と`VerseTags`を有効にして再起動すること、Add Static Mesh Entitiesで使えるメッシュの条件。
- エディタで確認: 拡張ノードが`AddNode`では置けず、Pythonでは置けること。
- エディタで確認: `GetNativeNodeSchema`の`default`が実際と違うことがあること、再生成でentityが作り直されること。
- 未検証: 旧形式の`MeshSelectorParameters`を書く手順が通るかどうか（通らないと考えられます）。

## 関連

- [Dataflow](Dataflow.md)
- [Scene Graph Overview](../SceneGraph/Overview.md)
- [uefn: PcgAndSceneGraph](../../uefn/05_Tooling_AIWorkflow/PcgAndSceneGraph.md)
