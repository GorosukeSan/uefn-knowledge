# Unreal Python のリフレクションの対応（型・プロパティの読み書き・コンテナ・Python で型を作る）

> 要約: Pythonで値を読んで書き換えただけのつもりが、レベルの実物まで変わっていた、ということが起きないように、型とプロパティの扱いをまとめました。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（エディタでの読み取り確認。確認で変えた値はすぐ元に戻した）

## はじめに
`unreal`モジュールの型は、C++のリフレクション情報から実行時に作られます。その中で一番気を付けたいのが、`get_editor_property`で返ってくる構造体です。

これはコピーではなく、持ち主のメモリへの参照です。配置済みアクタのルートコンポーネントから`relative_location`を取って、戻り値の`.x`を書き換えたところ、アクタ側の値がそのまま変わりました。通知もトランザクションもdirtyも無く、ワールド位置も更新されません。

一般の資料には「構造体は値渡しなので、取り出して直したらsetし直す」とだけ書かれていることが多いです。そのまま信じると、読み取りのつもりのコードがレベルを書き換えてしまいます。

## 型と読み書き

### 1. 型とプロパティの見え方
Unrealの型は`unreal.<名前>`として見えます。Blueprintのクラスは、`unreal.load_class(None, ".../X.X_C")`などで取ります。

UENUMの値は大文字のスネークケースです。たとえば`unreal.ComponentMobility.MOVABLE`は、`.value` = 2、`.name` = "MOVABLE"でした。

UEFNでは、Pythonから見えていても、許可リストで書き込みを拒否されるものがあります（[UefnPythonBasics](UefnPythonBasics.md)の「触らないもの」）。

### 2. 名前・文字列の型
`unreal.Name`は大文字小文字を区別せずに比較するので、`unreal.Name('Abc') == 'abc'`はTrueになります。`str`は文字列としてそのまま渡せます。

パスは、クラスなら`TopLevelAssetPath('/Script/Engine', 'BlueprintGeneratedClass')`、アセットなら`SoftObjectPath`です。UEFNの`ARFilter`には`object_paths`が無いので、アセットレジストリでは`soft_object_paths`を使います。

### 3. プロパティの読み書き: `set_editor_property`を使う
エディタのデータを変えるときは、`set_editor_property`を使います。`obj.foo = v`のような属性代入との違いや、変更通知とUndoの記録がUEFNでどう働くかは未検証です。

`get_console_variable_int_value("Editor.Scripting.EnforceEditorPropertyAccess")`は0でした。ただ、このコンソール変数があって0なのか、無いから0が返ったのかは区別できていません。通知やUndoが付くとは考えずに、書いたあとは読み戻して確かめてください。

Verseのフィールド（Scene Graphのcomponentの@editableなど）は、`get_editor_property`では読めません。`toolset_registry.execute_tool`で`EntityToolset`を使います（[ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)）。

### 4. 構造体とコンテナは「持ち主への参照」で返る
`relative_location`のような構造体を`get_editor_property`で取ると、持ち主のメモリを指すラッパーが返ってきます。戻り値を書き換えると、持ち主が直接変わります。ここで確かめたのは構造体で、Array / Set / Mapも参照で返るかは未検証です。

実際に、`loc = comp.get_editor_property("relative_location"); loc.x = loc.x + 12345`を実行すると、そのあと読み直した`comp.get_editor_property("relative_location").x`は書き換えた値になりました。一方で`get_actor_location()`は元のままで、トランスフォームの再計算は走っていません。`get_dirty_map_packages()`も空でしたが、保存すると書き換えた値が残る可能性があります。

逆に、関数の戻り値はコピーです。`actor.get_actor_location()`などの結果を書き換えても、実物は変わりません。また、純粋なPython変数どうしの代入も参照なので、`w = v; w.x = 9`とすると`v.x`も9になります。

扱い方の原則は、次の2つです。

- 調べるだけのときは、`.copy()`を取ってから触るか、触らないでおきます。
- 変えるときは、コピーを直して`set_editor_property("名前", 新しい値)`で書き戻します。

  ```python
  # 断片（`comp` は取得済みのコンポーネント）
  loc = comp.get_editor_property("relative_location").copy()
  loc.x += 100
  with unreal.ScopedEditorTransaction("Move"):
      comp.set_editor_property("relative_location", loc)
  ```

アクタを動かす場合は、`set_actor_location`などの関数か、`EditorActorSubsystem.set_actor_transform`を使います。こちらはトランスフォームもちゃんと更新してくれます。

### 5. コンテナ
`unreal.Array(型)`、`unreal.Set(型)`、`unreal.Map(キー型, 値型)`があります。引数にはPythonのlist / set / dictをそのまま渡せば、変換してくれます。

要素の型は固定で、違う型を入れると変換エラーになります。`+=`はArrayのまま、Setの`+=`はTypeError、大小比較は不可、といった演算の癖は[UefnPythonBasics](UefnPythonBasics.md)の表にあります（v43.00）。

プロパティから取ったArrayに`append`したとき、持ち主の配列まで変わるかは未検証です。書き戻すときは`set_editor_property`を使ってください。

### 6. オブジェクト・クラスの取得
取得に使える関数は次のとおりで、どれもUEFNにあります。

- `unreal.load_object(None, "/Path/Asset.Asset")`
- `unreal.load_class(None, "/Path/BP.BP_C")`
- `unreal.find_object(None, "<完全パス>")`（読み込み済みのものだけ）
- `unreal.load_asset("/Path/Asset")`
- `unreal.new_object(型, outer=None, name=None)`

BlueprintクラスのPython型は、`unreal.get_blueprint_generated_types([".../BP.BP_C"])`で取れます。

Fortnite側のアセットは、クック済みの`BlueprintGeneratedClass`です（`AssetData.is_cooked()`がTrue）。`Blueprint`クラスのアセットは77件だけで、ほぼ全部がBPGCとして見えます（[UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)の3）。

### 7. デリゲート
`on_*`という名前のデリゲートは、`dir`で探せます。`LevelEditorSubsystem`なら`on_map_opened`や`on_pre_save_world`などがあります。

登録したものは、エディタを閉じるまで残ります。MCPの`execute_python`は呼ぶたびに名前空間が変わるので、ハンドルや関数への参照をモジュールに持っておかないと二重登録になります。なお、デリゲートに登録した動作は、UEFNではまだ試していません。

### 8. Pythonで型を作る（`@unreal.uclass`など）
`uclass`などのデコレータ、`unreal.ToolsetDefinition`、`toolset_registry.tool_call`、`registration.Registration`は、v43.12にあります（`hasattr`と`dir`で確認）。

ただ、実際にクラスを定義して登録できるか、MCPから呼べるToolsetを作れるかは未検証です。[McpCapabilityMatrix](McpCapabilityMatrix.md)には「PythonでToolsetを自作 ×（v42系）」とありますが、少なくとも部品はv43.12にあります。起動スクリプトは走らないので（[UnrealPythonPluginInternals](UnrealPythonPluginInternals.md)の3）、作れたとしてもエディタを開くたびに定義し直すことになります。

## やりがちな失敗
読むだけのつもりで、`get_editor_property`の戻り値の構造体や配列を書き換えてしまうことです。通知も無いまま、実物が変わります。

## 確認したこと
- 片側だけ確認（v43.12）: 列挙値の見え方、名前とパスの扱い、構造体が参照で返ること、関数の戻り値がコピーであること、取得の関数やデコレータがあること。エディタで確認した結果で、読み取りが中心です。確認で変えた値はすぐ元に戻しています。
- 片側だけ確認（v43.00）: コンテナの演算の癖。
- 未検証（v43.12）: 属性代入との違い、通知とUndo、Array / Set / Mapが参照で返るか、`append`の影響、デリゲートの登録、Pythonでの型の定義と登録。

## 関連
- [UefnPythonBasics](UefnPythonBasics.md)、[UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)、[UnrealPythonPluginInternals](UnrealPythonPluginInternals.md)
