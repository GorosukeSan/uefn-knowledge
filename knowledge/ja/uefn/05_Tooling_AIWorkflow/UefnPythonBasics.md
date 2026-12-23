# UEFN Python の基本と制約

> 要約: UEFNでエディタ自動化のPythonを書こうとして、直したのに古いまま動く、結果が返らない、とつまずく人向けに、実行方法と制約をまとめました。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（v44.00 の実行規則は MCP 実行で確認。v43.x の実測の項目は節ごとにその版を付ける。「2 つの実行方式」は公式ドキュメントだけ）

## 最初に知っておきたいこと
v44.00時点では、UEFN専用のPython SDKや、ゲームプレイ用のPythonはありません。あるのはUE5の`unreal`モジュール（エディタ自動化）で、そこにUEFNの許可リストやValidationの制約が掛かっています。

MCPの`ValkyriePythonToolset.IsPythonEnabledInUEFN`がfalseでも、UEFN内のPythonは動きました。このfalseを根拠に「Pythonは使えない」と判断したのは間違いでした。

もう1つ、importしたモジュールはエディタを閉じるまでキャッシュされます。共通モジュールを直しても古い定義のまま動いて、「unknown column」（知らない列）というエラーになりました。

## 使い方と制約

### 実行方法
Python Editor Scriptingは、エディタ設定で有効にします（v43.00でプロジェクト設定から移りました）。MCPの`ValkyriePythonToolset.EnablePythonForMainProject`でも有効にできます。ただ、説明文の通り、確認なしでプロジェクトのPython（起動スクリプトを含む）が走るようになるので、ユーザーがはっきり求めたときだけ使ってください。

人が実行するなら、`Tools > Execute Python Script`か、Output Logで`py "<path>"`です。

MCPからは、`editor_toolset.toolsets.python_scripting.PythonScriptingTools`の`execute_python`でエディタ内Pythonを実行できます。`unreal`モジュールも使えます。引数は`{"script": {"language": "Python", "content": "<ソース>"}}`の形で、`code`などのキーでは失敗します。

`unreal`は最初からimport済みで、同梱のPythonは3.11.8です。また、会話ごとに最初に`read_me`を読む決まりがあります（ツールの説明文に、名前空間・async/await・他のツールの組み合わせ方が書いてあります）。`unreal`のAPIは、使う前に`search_symbols` / `get_symbol`で確かめましょう。

v44.00の実行の決まりは、次の通りです。

| 項目 | v44.00の挙動 |
|---|---|
| 結果 | **最後の式の値**が返ります。文字列はそのまま、それ以外はJSONです |
| `print` | Output Log（`LogPython`）に出るだけで、結果には入りません。返したい値はスクリプトの最後の式にします |
| `import` | 最上位にしか書けません（関数の中は不可です） |
| 同期の待ち | `time.sleep`、`subprocess.run`、`requests.get`などは**実行前にはじかれます** |
| `await` | 最上位で使えます（長い処理はawaitで制御を返します） |

他のツールは、スクリプトの中から`call_tool`で呼べます。依存する呼び出しをつないで、大きな結果を絞ってから返す用途です。こちらは説明文を読んだだけなので、書き方は`read_me`で確かめてください。

v43.xで`execute_python`を実際に使った例もあります。撮影中だけ`r.EyeAdaptationQuality`を0にして戻す（[TransparentIconCapture](TransparentIconCapture.md)）、prefabの親を`unreal.BlueprintEditorLibrary.reparent_blueprint`で差し替える（[McpCapabilityMatrix](McpCapabilityMatrix.md)）などです。

長いスクリプトを回すなら、ファイルを読んで`content`に入れて呼ぶだけの、小さなラッパーを作っておくと楽です。

なお、v44.00時点のUEFN同梱Pythonには、PySideがありません。Tkinterは使えます（[PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)の方式で）。

### よく使うAPI
仕組み・型の対応・編集APIの詳しい話は、次のページにまとめています。

- [UnrealPythonPluginInternals](UnrealPythonPluginInternals.md)（起動・sys.path・`execute_python`の検査）
- [UnrealPythonReflectionModel](UnrealPythonReflectionModel.md)（`get_editor_property`の戻り値の構造体は持ち主への参照で、書き換えると実物が変わります）
- [UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)（サブシステム・アセットレジストリ・保存）

よく使うのは、次のものです。実際のAPIは、`dir(unreal)`などで現物を確認してください。

- `unreal.EditorActorSubsystem.get_all_level_actors()`（Preview/PIEのアクタは除外して扱います）
- `get/set_actor_label`、`get/set_folder_path`、`get/set_editor_property`
- `unreal.ScopedEditorTransaction`（Undoできるようにします）、`unreal.log*`
- `unreal.ScopedSlowTask`（進捗表示。UEFNにあるかはv44.00で確認していない、未検証のものです）

MCPで届かないところを、Pythonで埋めた例もあります。

- Fortniteの小道具BPを配置するには、`unreal.get_editor_subsystem(unreal.EditorActorSubsystem).spawn_actor_from_class(unreal.load_class(None, "<BP のパス>_C"), unreal.Vector(...), unreal.Rotator(...))`を使います。MCPの`AddToSceneFromClass`は拒否されます（[McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)）。
- 組み込みデバイスのアセット参照は、`actor.set_editor_property("sequence", level_sequence)`で設定できます（シネマティックシーケンスのSequenceは、`SetClassicDeviceOption`では選べません）。
- レベルシーケンスは、`unreal.AssetToolsHelpers.get_asset_tools().create_asset(name, folder, unreal.LevelSequence, unreal.LevelSequenceFactoryNew())`で作って、`seq.set_playback_end_seconds(秒)`で長さを決めます（[SequencerAndAnimationPython](SequencerAndAnimationPython.md)）。

Verseフィールドは`get_editor_property`では読めないので、ツールを経由します。v44.00では、componentやデバイスの`Script`サブオブジェクトを`ObjectToolset.ListProperties / GetProperties`に渡します（説明文を読んだだけです。[ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)）。

コンテナの演算には、次のクセがあります。

| 書き方 | v43.00の結果 |
|---|---|
| `unreal.Array`の`a += [...]` | Arrayのままです（Noneになりません） |
| `unreal.Set`の`s \|= {...}` | 使えます |
| `unreal.Set`の`s += ...` | TypeError（unsupported operand）になります。`\|=`か`add()`を使います |
| `unreal.Array`の`>=`などの大小比較 | 例外「Only == and != comparison is supported」が出ます。比べるときは`list(a)`にしてから比べます |

v42までは`+=`がNoneを返したので、`a = a + [...]`と書き換える回避コードが必要でした。v43.00では要りません。ただ、Setに`+=`を使っていたコードはTypeErrorになるので、`|=`に直してください。

### MCPから渡すPythonの書き方の癖
MCPのツールを引数なしで呼ぶと、スキーマが返ることがあります。必須の引数を確かめるのに使えます（v43.10で確認しました）。

`exec(compile(...))`で別のファイルを読み込むと、`'await' outside function`になりました（v43.x）。ファイルの中身は、`script.content`に直接埋め込みます。MCPに渡すスクリプトの改行は、LFにしてください。CRLFだと失敗しました（v43.x）。

エラーが出た後は、何が適用されたかを読んで確かめてから再試行します。

Verseだけの反映（`push`）がBuildAllの後で使えない場合は、`StopSession` → `StartSession`でセッションを立て直します。v44.00のビルドは、`SolarisEditor.VerseSourceEditorSubsystem.BuildAll`です（[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)）。

v43.xまでは、`ProgrammaticToolset.execute_tool_script`（サンドボックス）で複数のツール呼び出しをまとめていました。`unreal`はimportできず、使えるモジュールは`time` / `json` / `math` / `re` / `copy` / `datetime`だけで、`async def run()`はdictを返す必要がありました。v44.00の一覧に、このツールはありません。

### エディタが開いているアセットを差し替える
エディタが読み込んでいる`.uasset`は、ファイルコピーで上書きできません（「Device or resource busy」になります）。パッケージを外してからコピーして、読み直します。

```python
# 断片（`src_uasset` / `dst_uasset` は差し替え元・先のファイルパス）
import unreal, shutil
asset = unreal.load_asset("/<Proj>/<Folder>/SM_X")
pkg = asset.get_package()
del asset
unreal.EditorLoadingAndSavingUtils.unload_packages([pkg])
shutil.copyfile(src_uasset, dst_uasset)   # 旧版の取り出しは RevisionControlLoreNotes の 14
```

### プロジェクト内の全オブジェクトのクラスを数える
`unreal.ObjectIterator()`で、パスがプロジェクト配下のオブジェクトのクラス名を数えます。entityに付いたcomponentだけでなく、`@editable`の中に入れ子で置かれたVerseのインスタンスまで拾えるのが便利です。削除の前後で数を比べると、欠落がわかります（[AiSafeChangeAndDeletion](AiSafeChangeAndDeletion.md)の5）。

```python
import unreal, collections
# 断片（`VERSE_PREFIX` は下のコメントの接頭辞の文字列。集計した `cnt` は呼び出し側で出力する）
cnt = collections.Counter()
for o in unreal.ObjectIterator():
    try:
        p = unreal.SystemLibrary.get_path_name(o)
    except Exception:
        continue
    if p.startswith("/<Proj>/"):
        cn = o.get_class().get_name()
        if cn.startswith(VERSE_PREFIX):   # Verse のクラス名の接頭辞「<Verse のフォルダ名>-」。実物の 1 つを print して確かめる
            cnt[cn] += 1
```

### 触らないもの
Detailsに表示されないプロパティ、許可リストにない変更、プロジェクト外のコンテンツへの変更はしないでください。Validationが失敗する原因になります。`.uasset`や外部アクタも、ファイルとして直接編集しないでください。

### モジュールキャッシュ対策
冒頭で触れた、モジュールキャッシュの対策です。エントリースクリプトで、同じフォルダの自作モジュールを`sys.modules`から外してからimportします。スクリプトのディレクトリは、`sys.path`にも足してあげます。

```python
# 断片（`my_common` などはこのページに無い自作モジュールの例）
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)
if __name__ == "__main__":
    for m in ("my_client", "my_gui", "my_common"):
        sys.modules.pop(m, None)
    import my_common
    my_common.main()
```

### 結果をAIが読める形で残す
実行結果は、固定のプレフィックスを付けてOutput Logに出して、txtやJSONにも書き出します。AIはそのファイルを読んで、次の判断をします。

### 公式ドキュメントの2つの実行方式（公式ドキュメント）
公式ドキュメント（https://dev.epicgames.com/documentation/fortnite/python-scripting-with-uefn-mcp）では、MCPからのPythonを「programmatic（プログラム的）スクリプト」と「Execute Python」に分けていて、Beta扱いです。

| 方式 | 安全性・速さ | 実行中のエディタ | 向く量 |
|---|---|---|---|
| programmatic | ツール経由の変更だけなので安全ですが、遅いです | 触れます | 数個〜50個ほど。待てないとき |
| Execute Python | 安全確認はありませんが、速いです | 終わるまで固まります | 数百回以上。ツールが無い操作 |

programmaticには決まりがあります。`unreal`は使えず、importできるのはjson・math・datetime・copy・re・timeだけです。`async def run():`を定義して、辞書を返します。待つときは`await sleep(秒)`です（1回10秒まで）。正確な決まりは、`get_execution_environment`で取ります。

Execute Pythonでは、先に`read_me`を呼びます。待つ呼び出しやブロックする呼び出しは拒否されます。Pythonで作った内容は公開ルールの検査を通っていないので、公開前に検証してください。

要確認なのが、このドキュメントは`ProgrammaticToolset`と`get_execution_environment`がある前提で書かれていることです。v44.00のMCP一覧には、どちらもありません（複数のツールをまとめるのは、`execute_python`の中の`call_tool`です）。使う前に`list_toolsets`で確かめてください。

使う前提として、Project SettingsのEnable Project Python Scriptsをオンにします。プロジェクトを開くときにPythonの許可を聞かれます（ToolsメニューのPythonで変えられます）。大きな変更の前には、Loreなどで戻せるようにしておきましょう。

1000個の立方体を置く目安は、ツール1回ずつで約200秒、programmaticで約25秒、Execute Pythonで約5〜14秒です。版・PC・レベルで変わります。

使うときは、まず10個で試して、頼む内容は絞ります。UEFNの画面で変えられないプロパティは変えないでください（検証に落ちて公開できません）。プロジェクト外のコンテンツも変えません。UEFNを更新するたびに、テストし直してください。

ちなみに、Execute Pythonの名前空間にある座標変換`luf`は、文書化されておらず、版で変わる可能性があります。変換後の位置は、レベルで確かめてください。

## やりがちな失敗
- MCPのフラグだけを見て、Pythonが使えるかどうかを判断する。
- 共通モジュールを直した後、エディタを再起動せず、キャッシュも消さずに「直らない」と悩む。
- PySide前提のGUIを書く。

## 確認したこと
- 片側だけ確認（v44.00 MCP）: v44.00の実行の決まり。
- 片側だけ確認（v43.00エディタ）: MCPで届かないところをPythonで埋めた例と、コンテナの演算。
- 片側だけ確認（v43.10エディタ）: 開いているアセットの差し替えと、全オブジェクトのクラス数え。
- 公式ドキュメントだけ: 「2つの実行方式」の内容。
- 未検証（v44.00）: `unreal.ScopedSlowTask`がUEFNにあるか。
- 要確認: 公式ドキュメントが前提にする`ProgrammaticToolset`と`get_execution_environment`が、v44.00の一覧にないという食い違い。

## 関連
- [PythonEditScriptPattern](PythonEditScriptPattern.md)、[PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)、[UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)、[McpCapabilityMatrix](McpCapabilityMatrix.md)
