# UEFN の Python 実行環境（sys.path・起動スクリプト・コードを渡す経路・スタブ・unreal モジュールの有無）

> 要約: init_unreal.pyを置いたのに動かない、一般のUnrealの資料どおりに書いたPythonがUEFNで通らない、というときに知っておきたい実行環境の話です。
> 対象: UEFN v43.12

## はじめに
Unrealの一般の資料には、「プロジェクトの`Content/Python/init_unreal.py`に書けば起動時に動く」「`py`で何でも動く」と書かれています。UEFNでは、これがそのまま通りません。

`unreal`モジュールは、C++のリフレクションから実行時に作られます。IDE用のスタブは別に生成されるファイルで、UEFNのものは約2,790,000行、約150 MBあります。手で開いて読むのは現実的ではありません。

また、MCPの`execute_python`は、エディタ内のPythonに文字列を渡すだけのものではありません。トップレベル`await`や、座標を変換する`luf`、ブロッキング呼び出しの検査などが足されているので、素の`py`とは動きが違います。

使い方の基本は[UefnPythonBasics](UefnPythonBasics.md)、型の対応は[UnrealPythonReflectionModel](UnrealPythonReflectionModel.md)、編集APIは[UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)にあります。

## 実行環境の中身

### 1. UEFNのPython実行環境
同梱されているPythonは3.11.8です。

`unreal.PythonScriptPluginSettings`と`PythonScriptPluginUserSettings`は、`hasattr`がFalseで、Pythonからは見えません。そのため、設定をPythonから読んで処理を分けることはできません。

コンソール変数は、`Engine.Python.IsPythonInRestrictiveMode` = 1、`Engine.Python.IsPythonLifeCycleDynamic` = 0、`Engine.Python.IsEnabledByDefault` = 1です。

### 2. sys.pathに入るもの
`sys.path`に入っているのは、同梱Pythonの標準ライブラリ類と、エンジンのプラグインの`Content/Python`だけでした。プラグインはPythonScriptPlugin、ToolsetRegistry、EditorToolset、AnimationAssistantToolset、MetaSoundToolset、GeometryToolsetです。

プロジェクトの`Content/Python`も、ユーザーフォルダの`Python`も入っていません。自作モジュールをimportしたい場合は、自分で`sys.path`に足してあげます（[UefnPythonBasics](UefnPythonBasics.md)のモジュールキャッシュ対策）。

### 3. 起動スクリプト
上の2のとおり、プロジェクトのフォルダは`sys.path`にありません。そのため、プロジェクトに`init_unreal.py`を置いても起動時には走らない、という前提で組みます。

起動のたびに何かをさせたい場合は、人が操作するか、MCPから呼び出して毎回流します。

### 4. コードを渡す経路
| 経路 | UEFN |
|---|---|
| Output Log / コンソールの`py <コード または ファイル.py 引数>` | 使えます（[UefnPythonBasics](UefnPythonBasics.md)） |
| `unreal.PythonScriptLibrary`（`execute_python_command`・`execute_python_command_ex`・`add_additional_path`など） | あります（`dir`で確認） |
| MCPの`PythonScriptingTools.execute_python` | 主な経路です |

コマンドラインの`-ExecutePythonScript`やリモート実行は使いません。UEFNの起動を作業者が制御できず、設定もPythonから見えないためです。MCPの`execute_python`を使いましょう。

### 5. MCPの`execute_python`が足しているもの
ここは、UEFN v43.12の`read_me`の本文と、エディタで動かした結果です。

まず、呼ぶたびに新しい名前空間で動きます。`unreal`はimport済みで、`asyncio`も使えます。`read_me`に「full interpreter access and no sandbox」とあるとおり、サンドボックスはありません。前の呼び出しで定義した変数は消えますが、モジュールとしてimportしたものは`sys.modules`に残ります。

トップレベルに`await`も書けます。長い処理では、ループの中で`await asyncio.sleep(0)`を入れてエディタに制御を返してあげてください。返さないと、その間エディタが止まります。`read_me`でも、1回の呼び出しは短くして、大きな作業は分けるように指示されています。

他のToolsetは、`import toolset_registry`してから`await toolset_registry.execute_tool("<Toolset の完全名>", "<Tool 名>", {引数の dict})`で呼びます。戻り値はdictで、値は`returnValue`に入っています。

エディタがLUF表示のときは、名前空間に`luf`があります。ここで気を付けたいのが、`unreal.Vector` / `Rotator` / `Transform`は常にエンジンのFRU（前・右・上）のままで、自動では変換されないことです。人に見せる座標やVerseと合わせる座標は、次の関数で変換します。

- `luf.vector_from_luf(left, up, forward)`
- `luf.vector_as_luf(v)`（戻り値のx=Left、y=Up、z=Forward）
- `luf.rotator_from_luf(...)`、`luf.rotator_as_luf(r)`
- スケールは`is_scale=True`を付けます（符号を反転しません）

それと、実行前にコードが検査されます。次のものが含まれていると、1行も実行されずに拒否されます。

- トップレベル以外のimportと、`from x import *`。関数の中だけでなく、`try:`の中のimportも「imports must be at the top level of the script」で拒否されます。
- `time.sleep`。`if False:`の中の呼ばれない行でも、「Rejected: line 3, 'time.sleep(...)' blocks …」で拒否されます。v44.00では`subprocess.run`や`requests.get`なども拒否されます（[UefnPythonBasics](UefnPythonBasics.md)）。代わりは`await asyncio.sleep(...)`や`await toolset_registry.execute_tool(...)`です。

戻り値は、スクリプトの最後の式の値です。`x = 40`の次に`x + 2`と書くと`"42"`が返ります。`print`の出力も合わせて返ってきます。

なお、`ProgrammaticToolset.execute_tool_script`はこれとは別物で、`unreal`をimportできないサンドボックスです（[UefnPythonBasics](UefnPythonBasics.md)）。

### 6. スタブ（unreal.py）とAPIの探し方
UEFNにもスタブがあって、v43.12では約2,790,000行、約150 MBです。今の版と合っているかは`unreal.is_stub_file_current()`、書き直しは`generate_stub_file`です。重い書き込みになります。

`generate_stub_file()`は、書き出しを予約してすぐ戻ります。完了は`is_stub_file_current()`で確かめる、と説明文にあります。v44.10では、呼んだ直後はファイルの日時が変わらず、少し後に書き直されます。v44.10のスタブは約164 MBです。

注意したいのが、スタブは書き直すと前の版が残らないことです。版ごとのAPIの差を取りたい場合は、書き直す前に「クラス名 → メンバー名」の索引を作って保存しておきましょう。v43.00からv44.10では、クラスが2,522増えて318減りました（v44.10はクラス約44,700、メンバー約177,000）。スタブのメンバーは、`def 名前(`と`名前: 型`の行から取れます。

APIを探すときは、MCPの`PythonScriptingTools`にある読み取りツールが便利です。

- `search_symbols {pattern: "<正規表現>", names_only?: bool, max_results?: int}` … クラス・関数・プロパティの定義行を探します（引数名は`pattern`で、`query`だとエラーです）。
- `get_symbol {name: "<クラス名など>"}` … 継承元ごとのメソッド一覧つきで定義を返します。
- `grep_stubs {pattern: "..."}` … スタブ全体の行をgrepします（`deprecated:`の確認に便利です）。
- `read_me` … `execute_python`の使い方です（上の5）。

スタブの`deprecated:`の行は、Python側の警告と同じ情報源です。`EditorLevelLibrary`などの古いAPIは、置き換え先がここに書いてあります（[UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)の2）。UEFNでは、公開されている汎用のUnrealのPythonドキュメントより、スタブのほうを正としてください。

### 7. unrealモジュールにあるもの・無いもの
v43.12で、`hasattr`で見た結果です。

無いのは、`Object.edit_property` / `modify_property`、`unreal.LegacyPropertyAccess`、`unreal.PropertyBag`、`unreal.VersePath`、`unreal.get_world_subsystem`です。

あるのは、`uclass` / `ustruct` / `uenum` / `ufunction` / `uproperty` / `uvalue`、`register_slate_pre/post_tick_callback`、`register_ticker_callback`、`register_python_shutdown_callback`、`ObjectIterator` / `ClassIterator` / `TypeIterator`、`InstancedStruct`、`AsyncFunctionResult`、`get_blueprint_generated_types`、`get_type_from_property`、`collect_garbage`、`purge_object_references`、`ToolsetRegistry`です。

外部の資料に載っているAPIは、スタブで有無を確かめてから使ってください。

## やりがちな失敗
- 一般の資料どおりにプロジェクトの`Content/Python/init_unreal.py`を置いて、起動時に動く前提で組んでしまう。
- `execute_python`で、`await asyncio.sleep(0)`を挟まずに数千件のループを回す。
- `unreal.Vector`に、FRUへ変換せずLUFの値をそのまま入れる。
- 公開ドキュメントだけを見て、スタブで有無を確かめずにAPIを使う。

## 関連
- [UefnPythonBasics](UefnPythonBasics.md)、[UnrealPythonReflectionModel](UnrealPythonReflectionModel.md)、[UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)
