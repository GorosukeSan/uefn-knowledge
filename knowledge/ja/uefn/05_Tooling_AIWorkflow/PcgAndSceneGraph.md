# PCG と Scene Graph（PCG は見た目、ロジックは別の entity）

> 要約: v43 で UEFN に入った PCG（プロシージャル生成）でレベルの見た目を量産するとき、Scene Graph の entity とどう組み合わせるか。結論は「**PCG は見た目だけを作る。ロジック（Verse の component）は PCG の生成物に付けず、別の entity に置く**」。PCG グラフを MCP やエディタで組む前に読む。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（v43.00。公開・性能は未検証）

## 問題 / 背景
- PCG で作れるものは「アクタ」と「entity」で条件が違う。Fortnite の組み込みメッシュでは entity を作れない。
- PCG の生成物は、作り直し（Regenerate）のたびに全部消えて作り直される。手で足した component や @editable の値は残らない。
- PCG のノードの座標は既定でワールド基準なので、ボリュームを動かしても生成物が付いてこない。

## 解決策

### 1. PCG で entity を作れるのは「プロジェクトに読み込んだメッシュ」だけ
- 「スタティックメッシュエンティティを追加」で、レベル直下に entity + `transform_component` + メッシュ component ができる。
- 使えるのは、プロジェクトに読み込んだメッシュ（Assets digest に `mesh_component` のクラスが生成されるもの）だけ。
- Fortnite に最初から入っているメッシュを指定すると「メッシュに対応する Verse クラスがありません」という警告が出て、**何も作られない**（エラーではないので見落としやすい）。
- 「アクタをスポーン」なら Fortnite のプロップ（GrayBox など）のクラスを直接指定して置ける。ただし置かれるのは**アクタ**で、entity ではない（Scene Graph の探索や component の対象にならない）。
- プレハブ（entity クラス）を置く「ターゲットエンティティを作成」は未検証。

| 置きたいもの | ノード | 結果 |
|---|---|---|
| 読み込んだメッシュの entity | スタティックメッシュエンティティを追加 | entity ができる |
| Fortnite 組み込みメッシュの entity | スタティックメッシュエンティティを追加 | 警告だけで何もできない |
| Fortnite のプロップ | アクタをスポーン | アクタができる（entity ではない） |
| プレハブ（entity クラス） | ターゲットエンティティを作成 | 未検証 |

### 2. 生成物に手で何かを足さない
- PCG が作った entity に、EntityToolset.AddComponent で自作の Verse component を付け、@editable の値を書き込むことはエディタ上ではできる。
- しかし Regenerate（ExecuteGraphInstance の再実行）をすると、entity は**全部消えて新しい ID で作り直され**、手で付けた component も @editable の値も残らない。
- したがって:
  - **ロジックは PCG の生成物に置かない**。ゲームの判定・状態・イベントを持つ component は、PCG と無関係な別の entity（手置きまたは Verse で実行時に生成）に置く。
  - どうしても生成物ごとに component が要るなら、PCG のノード（コンポーネントを追加など）で**毎回付ける**形にして、作り直しても同じ結果になるようにする。
  - 生成物の entity の ID や名前を、Verse・MCP の設定・記録から参照しない（作り直しで変わる）。
- 実行時に Verse から PCG 製の entity を `FindDescendantComponents` やタグで見つけられるかは未検証（実行時の確認は未実施）。

### 3. Scene Graph の entity を PCG の入力にする
- 「エンティティ データを取得」（dataSource = All、PointPerEntity、componentClass に自作の component）で、**その component を持つ entity だけ**を点として読める。点の位置に小道具を置ける（3 個中、component を付けた 1 個だけに置かれた）。
- 方向は「ロジックの entity → PCG」にそろえる。ロジック側の entity に目印の component を付けておき、PCG はそれを読んで見た目を飾る。逆（PCG の生成物にロジックを付ける）はしない。

### 4. ツールの注意
- 「ポイントを作成」「ポイントグリッドを作成」の座標は既定でワールド基準（coordinateSpace = World）。`LocalComponent` にしないと、ボリュームを動かしても点が動かない（生成物が原点に重なる）。
- 生成物は PCG ボリュームのアウトライナーフォルダに入らない（ルートに出る）。フォルダ分けは生成のあとで行い、作り直すたびにやり直しになる。
- PCG ボリュームを消すと、生成物も一緒に消える。ExecuteGraphInstance をもう一度実行すると、前の生成物は消えて作り直される。
- グラフのパラメータ（Get Graph Parameter）でノードの設定を上書きできる（例: ブール値でブランチを切り替え、辺ごとに柵とアーチを出し分ける）。
- `PCGToolset.ListNativeNodes` はノード名を**エディタの表示言語**で返す。日本語エディタでは「ウェイト」「複合定数を作成」などになり、英語名（`Weight`）を渡すと not found になる（片側だけ確認・v43.00）。訳がずれている名前もある（「ウェイト」は Wait ノードの誤訳）。ノード名はスクリプトにハードコードせず、毎回 `ListNativeNodes` の結果から取る。
- AssetToolset.FindAssets では Fortnite の StaticMesh がほとんど出てこない。GetDependencies も Fortnite のアセットには使えない。

### 5. 公開・性能
- 作った PCG グラフを ValidateAssets にかけて、警告・エラーは 0 件だった（片側だけ確認・v43.00）。
- PCG が実験的機能として公開をブロックするかは未検証（公開の検証をしていない）。公開する島で使う前に、公開の検証を一度通す。
- 生成物のメモリ・性能への影響は未検証。

## アンチパターン
- PCG の生成物の entity に手で Verse component を付けて、ゲームのロジックをそこに置く（Regenerate で消える）。
- Fortnite 組み込みメッシュで「スタティックメッシュエンティティを追加」を使い、何もできていないのに気付かない（警告だけ）。
- 「アクタをスポーン」で置いた物を entity だと思い、Scene Graph の探索で見つけようとする。
- 座標空間を World のままにして、ボリュームを動かせば生成物も動くと思う。
- 生成物の ID・名前を設定や記録に書き残す。

## 関連
- [02_SceneGraphDesign/LogicVisualSeparation](../02_SceneGraphDesign/LogicVisualSeparation.md)（ロジックと見た目を分ける一般原則）
- [McpCapabilityMatrix](McpCapabilityMatrix.md)（PCG の可否の早見表）、[McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)
