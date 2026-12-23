# Interchange: FBX・glTF などの新しいインポート経路（UE6）

> 要約: 同じメッシュを取り込んだのにNaniteやマテリアルの結果が違う、という場合の原因と、Pythonで画面を出さずに取り込む方法を紹介します。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

## 何をするものか

ファイル形式ごとの古い`UFactory`に代わる、インポートとエクスポートの共通の仕組みです。処理は3段階で進みます。

1. Translatorがファイルを読み、中間のノードに変換します
2. Pipelineがノードを見て、何をどう作るかを決めます
3. Factoryがアセットやアクターを作ります

本体のInterchange・Interchange Editor・Interchange Assetsは正式版で、既定で有効です。OpenUSD、OpenVDB、布アセットなどの拡張はExperimentalで、既定は無効です。

## 使い方

### どの経路になるか

ふつうのドラッグ＆ドロップとImportボタンは、Interchangeを通ります。次の場合は旧経路になります。

- `AssetImportTask.factory`に`unreal.FbxFactory()`などを指定したとき（FBXもOBJも旧経路）
- MCPの`StaticMeshToolset.ImportFile`（FBX / OBJ）と`SkeletalMeshToolset.ImportFile`
- 音声（Interchangeの音声翻訳器は既定で無効）

ファクトリを明示すると旧FBXインポーターになるのが、特に引っかかりやすい所です。同じメッシュを取り込み直すと、次のように違いました。

| 経路 | Nanite | マテリアル |
|---|---|---|
| Interchange | ON | `MaterialInstanceConstant`など |
| 旧FBXインポーター | OFF | `Material` |

どちらを通ったかは、`asset_import_data`の型（`InterchangeAssetImportData`か`FbxStaticMeshImportData`）で分かります。ログが`LogInterchange*`か`LogFbx`かでも見分けられます。

### 形式ごとの既定

| 形式 | Interchange | レベルへ取り込み（ToLevel） |
|---|---|---|
| FBX | 有効 | 有効 |
| OBJ | 有効 | 無効 |
| glTF / glb | 常に有効 | |
| 画像（PNG、EXR、TGA、PSDなど） | 有効 | |
| 音声（WAV、MP3、OGGなど） | 無効 | |
| USD | プラグインが既定で無効 | 無効 |

切り替えたい場合は、CVar `Interchange.FeatureFlags.Import.<形式>`です。

### Pythonで自動インポート

```python
import unreal

manager = unreal.InterchangeManager.get_interchange_manager_scripted()
source = unreal.InterchangeManager.create_source_data("C:/Import/chair.fbx")

params = unreal.ImportAssetParameters()
params.is_automated = True          # 画面を出さない
params.replace_existing = False     # 既定は True（上書き）
params.destination_name = "SM_Chair"

for path in manager.import_asset("/Game/Props", source, params):
    unreal.log(path)                # 同期。作ったオブジェクトのパスが返る
```

`InterchangeManager`を使って、画面を出さずにFBXを取り込む例です。`replace_existing`の既定はTrueなので、上書きしたくない場合はこのようにFalseにしてください。このコードは、このままの形では確認していません（使っている呼び出しはエディタで確認しています）。

`AssetTools.import_asset_tasks`も、`factory`を空にすればInterchangeを通ります。ただし`AssetImportTask.result`はPythonから読めないので、`imported_object_paths`を使ってください。

### パイプラインを差し替える

`params.override_pipelines`に、パイプラインアセットの`SoftObjectPath`を入れます。標準のアセット用は`/Interchange/Pipelines/DefaultAssetsPipeline`です。

Pythonで作る場合は、`unreal.InterchangePythonPipelineBase`を派生して`scripted_execute_pipeline`を上書きします。そして`InterchangePythonPipelineAsset`の`PythonClass`に指定します。この手順はまだ確認していません。Pythonのパイプラインは一時的なクラスなので、設定の既定値はスクリプトに書いておきましょう。

## 仕組み

インポートは非同期で動きます。続けて使いたい場合は、同期の`import_asset`を使うか、`wait_until_all_tasks_done(False)`で待ちます。

MCPのEditorToolsetには、Interchange専用のツールはありません。`TextureToolset.ImportFile`はInterchangeを使い、法線マップの自動判定を切っています。FBX / OBJのメッシュ取り込みツールは旧経路なので、Interchangeのプリセットやパイプライン設定は効きません。

6.0の非推奨化で、ジョイントのノードは`UInterchangeBoneNode`、メッシュのまとまりは`UInterchangeLODContainerNode`に置き換わりました。自作のパイプラインを移すときは確かめてください。

## 落とし穴

ファクトリを指定すると旧経路になり、NaniteがOFFになります。これはStaticMeshでの話で、SkeletalMeshは確認していません。

逆にInterchangeでは、`bBuildNanite`の既定が有効です。三角形の少ない小物もNaniteになります。

glTFは`<フォルダ>/<ファイル名>/StaticMeshes/`のように下の階層へ入り、戻り値の順番も決まっていません。型で選んであげましょう。

また、Interchangeの機能はVerseから呼べません。

## 確認したこと
- エディタで確認: `FbxFactory`を指定するとFBXもOBJも旧経路になること、経路ごとのNaniteとマテリアルの違い（NaniteはStaticMeshで確認、SkeletalMeshは未確認）。
- エディタで確認: `AssetImportTask.result`がPythonから読めないこと、小さいメッシュもNaniteになること、自動インポートで使う呼び出し（ページ内のコードそのままは未検証）。
- 未検証: Pythonでパイプラインを作る手順。

## 関連

- [Chaos](Chaos.md)
- [ModelingTools](ModelingTools.md)
