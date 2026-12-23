# Chooser / PoseSearch: 表でアセットを選ぶ・Motion Matching（UE6）

> 要約: 条件でアニメを選ぶChooser TableとMotion Matchingの使い方、Pythonでは組めない所や保存し忘れやすい所を紹介します。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

## 何をするものか

**Chooser Table**は、速度や状態タグなどの入力で行を絞って、行の結果（アセット、クラス、別の表）を返します。**Proxy Table / Proxy Asset**は、「リロード用アニメ」のような抽象キーを、武器ごとなどの表で実体に置き換える仕組みです。

**PoseSearch**は、アニメの特徴（軌跡、足の位置と速度など）を索引にして、いまの姿勢に最も近いポーズを探します。これがMotion Matchingです。

どちらも正式版です（一部の機能はExperimental）。有効にしていないつもりでも、Moverの依存で有効になっていることがあります。

## 使い方

### Chooserを作って評価する

```python
import unreal

table = unreal.load_asset("/Game/Anim/CHT_Locomotion")
context = unreal.get_default_object(unreal.Character)  # 表のパラメータに合うオブジェクト
library = unreal.get_default_object(unreal.ChooserFunctionLibrary)

result = library.call_method("EvaluateChooser", (context, table, unreal.AnimSequence))
unreal.log(result)    # どの行も通らなければ None
```

表を読み込んで、パラメータに合うオブジェクトを渡して評価する例です。エディタでは`ChooserTableFactory`で作り、Pythonでは`ChooserTableEditorLibrary`で列・行・セルを組みます。

評価の関数はBlueprint内部用でPythonに出ていませんが、CDOの`call_method`で呼べました。このコードは、このままの形では確認していません。

### どの行が選ばれるのか

1. 列を左から順に処理して、行を絞ります
2. 複数残ったら、コストのある列（Float Differenceなど）の低い順に並べます
3. 上から順に結果を作り、最初に成功した行を返します（全件モードならすべて返します）
4. 何も通らなければFallbackの結果です。未設定ならnullになります

列は左から順に評価されるので、トランジションの重いものは右に置きます。また、Float Range列は両端を含みます。境界の値は複数の行に当たるので、最初の1件は上の行になります。

### Motion Matchingでロコモーションを作る

次の手順は、エディタではまだ試していません。

1. Pose Search Schemaを作ります。スケルトンを指定して、TrajectoryチャンネルとPoseチャンネルを足します（Poseの既定の骨は`foot_l` / `foot_r`。違うスケルトンでは直します）。
2. Pose Search Databaseを作り、Schemaを指定してアニメを追加し、索引の作成が終わるのを待ちます。
3. AnimGraphで`Motion Matching` → `Pose History` → Output Poseとつなぎます。慣性ブレンドを使うなら、Inertializationノードが必要です。
4. CharacterMovementの軌跡は`PoseSearchGenerateTransformTrajectory`で作り、Pose Historyの`TransformTrajectory`に渡します。Moverは`UMoverTrajectoryPredictor`を使います（[Mover](Mover.md)）。
5. 条件でDatabaseを切り替えるときは、Chooserの結果型を`PoseSearchDatabase`にしてAllResultsで評価し、`SetDatabasesToSearch`に渡します。

複数のDatabaseを比べたい場合は、同じNormalization Setに入れてあげましょう。

### 主な既定値

| 項目 | 既定 |
|---|---|
| SchemaのSampleRate | 30 Hz |
| TrajectoryチャンネルのWeight | 7.0（ほかのチャンネルは1.0） |
| ContinuingPoseCostBias | -0.01（続けて再生しやすくする） |
| LoopingCostBias | -0.005 |
| 候補から外す範囲 | 末尾0.3秒 |
| 検索モード | PCAKDTree（次元4、再評価200件） |
| Motion MatchingのBlendTime | 0.2秒 |

## 仕組み

Databaseはエディタで非同期に索引を作り、DDCに保存します。索引の作成中に検索すると、無効な結果になります。そのことはWarningではなく通常のログとして出るだけなので、見落とさないようにしてください。

総コストは、特徴の重みつき二乗差に、Notifyや継続のバイアスを足したものです。内訳はRewind DebuggerのPose Search Debuggerで見られます。

UAF用のChooser / Pose Searchノードは別のExperimentalプラグインで、AnimBlueprint版より設定が少ないです（[AnimNext](AnimNext.md)）。

## 落とし穴

PythonやMCPでは、Databaseにアニメを追加できません。`DatabaseAnimationAssets`が編集不可なので、エディタかC++で追加します。また、`PoseSearchSchemaFactory`と`PoseSearchDatabaseFactory`はダイアログ前提なので、Pythonでは`DataAssetFactory`を使います。

Pythonで組んだChooserは保存されないので、`save_asset`してください。忘れると組んだ内容が残りません。

Pose Match列（Experimental）は一番右に置きます。Proxy Tableのバインドが無いと、nullが返ります。Proxy Asset側には、代わりになる結果（Fallback）がありません。

`AddStructParam`は参照で持つので、一時変数は渡さないでください。UAFのChooserは、Signatureアセットを使えません。

## 確認したこと
- エディタで確認（Pythonから）: ChooserがMoverの依存で有効になること、CDOの`call_method`で評価できること（ページ内のコードそのままは未検証）。
- エディタで確認: 評価の順序の一部と、Float Range列の境界で上の行が最初になること。
- エディタで確認: PythonでDatabaseにアニメを追加できないこと、`DataAssetFactory`を使うこと、`save_asset`が必要なこと。
- 未検証: Motion Matchingでロコモーションを作る手順。

## 関連

- [Mover](Mover.md)
- [AnimNext](AnimNext.md)
- [StateTree](StateTree.md)
