# Interchange: FBX・glTF などの新しいインポートの仕組み（UE6）

> 要約: 同じメッシュを取り込んだのにNaniteやマテリアルの結果が違う、という場合の原因と、Pythonでダイアログを出さずに取り込む方法を紹介します。
> 対象: UE6 開発版（main、2026-11）

## 何をするものか

ファイル形式ごとの古い`UFactory`に代わる、インポートとエクスポートの共通の仕組みです。処理は3段階で進みます。

1. Translatorがファイルを読み、中間のノードに変換します
2. Pipelineがノードを見て、何をどう作るかを決めます
3. Factoryがアセットやアクターを作ります

本体のInterchange・Interchange Editor・Interchange Assetsは正式版で、デフォルトで有効です。OpenUSD、OpenVDB、布アセットなどの拡張はExperimentalで、デフォルトは無効です。

## 使い方

### 使われるインポーター

ふつうのドラッグ＆ドロップとImportボタンは、Interchangeを通ります。次の場合は旧インポーターが使われます。

- `AssetImportTask.factory`に`unreal.FbxFactory()`などを指定したとき（FBXもOBJも同じ）
- MCPの`StaticMeshToolset.ImportFile`（FBX / OBJ）と`SkeletalMeshToolset.ImportFile`
- 音声（Interchangeの音声用Translatorはデフォルトで無効）

ファクトリを明示すると旧FBXインポーターになるのが、特に引っかかりやすい所です。同じメッシュを取り込み直すと、次のように違いました。

| インポーター | Nanite | マテリアル |
|---|---|---|
| Interchange | ON | `MaterialInstanceConstant`など |
| 旧FBXインポーター | OFF | `Material` |

どちらを通ったかは、`asset_import_data`の型（`InterchangeAssetImportData`か`FbxStaticMeshImportData`）で分かります。ログが`LogInterchange*`か`LogFbx`かでも見分けられます。

### 形式ごとのデフォルト

| 形式 | Interchange | レベルへ取り込み（ToLevel） |
|---|---|---|
| FBX | 有効 | 有効 |
| OBJ | 有効 | 無効 |
| glTF / glb | 常に有効 | |
| 画像（PNG、EXR、TGA、PSDなど） | 有効 | |
| 音声（WAV、MP3、OGGなど） | 無効 | |
| USD | プラグインがデフォルトで無効 | 無効 |

切り替えたい場合は、CVar `Interchange.FeatureFlags.Import.<形式>`です。

### Pythonで自動インポート

```python
import unreal

manager = unreal.InterchangeManager.get_interchange_manager_scripted()
source = unreal.InterchangeManager.create_source_data("C:/Import/chair.fbx")

params = unreal.ImportAssetParameters()
params.is_automated = True          # ダイアログを出さない
params.replace_existing = False     # デフォルトは True（上書き）
params.destination_name = "SM_Chair"

for path in manager.import_asset("/Game/Props", source, params):
    unreal.log(path)                # 同期。作ったオブジェクトのパスが返る
```

`InterchangeManager`を使って、ダイアログを出さずにFBXを取り込む例です。`replace_existing`のデフォルトはTrueなので、上書きしたくない場合はこのようにFalseにしてください。

`AssetTools.import_asset_tasks`も、`factory`を空にすればInterchangeを通ります。ただし`AssetImportTask.result`はPythonから読めないので、`imported_object_paths`を使ってください。

### パイプラインを差し替える

`params.override_pipelines`に、パイプラインアセットの`SoftObjectPath`を入れます。標準のアセット用は`/Interchange/Pipelines/DefaultAssetsPipeline`です。

Pythonで作る場合は、`unreal.InterchangePythonPipelineBase`を派生して`scripted_execute_pipeline`をオーバーライドします。そして`InterchangePythonPipelineAsset`の`PythonClass`に指定します。Pythonのパイプラインは一時的なクラスなので、設定のデフォルト値はスクリプトに書いておきましょう。

## 仕組み

インポートは非同期で動きます。続けて使いたい場合は、同期の`import_asset`を使うか、`wait_until_all_tasks_done(False)`で待ちます。

MCPのEditorToolsetには、Interchange専用のツールはありません。`TextureToolset.ImportFile`はInterchangeを使い、法線マップの自動判定を切っています。FBX / OBJのメッシュ取り込みツールは旧インポーターを使うので、Interchangeのプリセットやパイプライン設定は効きません。

6.0の非推奨化で、ジョイントのノードは`UInterchangeBoneNode`、メッシュのまとまりは`UInterchangeLODContainerNode`に置き換わりました。自作のパイプラインを移すときは確かめてください。

## 落とし穴

ファクトリを指定すると旧インポーターが使われ、NaniteがOFFになります。これはStaticMeshでの結果です。

逆にInterchangeでは、`bBuildNanite`のデフォルトが有効です。三角形の少ない小物もNaniteになります。

glTFは`<フォルダ>/<ファイル名>/StaticMeshes/`のように下の階層へ入り、戻り値の順番も決まっていません。型で選んであげましょう。

また、Interchangeの機能はVerseから呼べません。

## 関連

- [Chaos](Chaos.md)
- [ModelingTools](ModelingTools.md)
