# Unreal Python のリフレクションの対応（型・プロパティの読み書き・コンテナ・Python で型を作る）

> 要約: Pythonで値を読んで書き換えただけのつもりが、レベルの実物まで変わっていた、ということが起きないように、型とプロパティの扱いをまとめました。
> 対象: UEFN v43.12

## はじめに
`unreal`モジュールの型は、C++のリフレクション情報から実行時に作られます。その中で一番気を付けたいのが、`get_editor_property`で返ってくる構造体です。

これはコピーではなく、持ち主のメモリへの参照です。配置済みアクタのルートコンポーネントから`relative_location`を取って、戻り値の`.x`を書き換えると、アクタ側の値がそのまま変わります（v43.12）。通知もトランザクションもdirtyも無く、ワールド位置も更新されません。

一般の資料には「構造体は値渡しなので、取り出して直したらsetし直す」とだけ書かれていることが多いです。そのまま信じると、読み取りのつもりのコードがレベルを書き換えてしまいます。

## 型と読み書き

### 1. 型とプロパティの見え方
Unrealの型は`unreal.<名前>`として見えます。Blueprintのクラスは、`unreal.load_class(None, ".../X.X_C")`などで取ります。

UENUMの値は大文字のスネークケースです。たとえば`unreal.ComponentMobility.MOVABLE`は、`.value` = 2、`.name` = "MOVABLE"です。

UEFNでは、Pythonから見えていても、許可リストで書き込みを拒否されるものがあります（[UefnPythonBasics](UefnPythonBasics.md)の「触らないもの」）。

### 2. 名前・文字列の型
`unreal.Name`は大文字小文字を区別せずに比較するので、`unreal.Name('Abc') == 'abc'`はTrueになります。`str`は文字列としてそのまま渡せます。

パスは、クラスなら`TopLevelAssetPath('/Script/Engine', 'BlueprintGeneratedClass')`、アセットなら`SoftObjectPath`です。UEFNの`ARFilter`には`object_paths`が無いので、アセットレジストリでは`soft_object_paths`を使います。

### 3. プロパティの読み書き: `set_editor_property`を使う
エディタのデータを変えるときは、`obj.foo = v`のような属性代入ではなく、`set_editor_property`を使います。通知やUndoが付くとは考えずに、`ScopedEditorTransaction`で包んで、書いたあとは読み戻して確かめてください。

Verseのフィールド（Scene Graphのcomponentの@editableなど）は、`get_editor_property`では読めません。`toolset_registry.execute_tool`で`EntityToolset`を使います（[ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)）。

### 4. 構造体とコンテナは「持ち主への参照」で返る
`relative_location`のような構造体を`get_editor_property`で取ると、持ち主のメモリを指すラッパーが返ってきます。戻り値を書き換えると、持ち主が直接変わります。

実際に、`loc = comp.get_editor_property("relative_location"); loc.x = loc.x + 12345`を実行すると、そのあと読み直した`comp.get_editor_property("relative_location").x`は書き換えた値になります。一方で`get_actor_location()`は元のままで、トランスフォームの再計算は走りません。`get_dirty_map_packages()`も空のままです。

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

プロパティから取ったArrayを変えたいときは、`list(a)`で写しを作って直し、`set_editor_property`で書き戻してください。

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

登録するときは、ハンドルや関数への参照をモジュールに持っておきます。MCPの`execute_python`は呼ぶたびに名前空間が変わるので、参照が無いと、あとから外せません。

### 8. Pythonで型を作る（`@unreal.uclass`など）
`uclass`などのデコレータ、`unreal.ToolsetDefinition`、`toolset_registry.tool_call`、`registration.Registration`は、v43.12にあります。v42系では、PythonでToolsetを自作できませんでした（[McpCapabilityMatrix](McpCapabilityMatrix.md)）。

プロジェクトの起動スクリプトは当てにできないので（[UnrealPythonPluginInternals](UnrealPythonPluginInternals.md)の3）、Pythonで定義した型は、エディタを開くたびに定義し直す前提で考えてください。

## やりがちな失敗
読むだけのつもりで、`get_editor_property`の戻り値の構造体や配列を書き換えてしまうことです。通知も無いまま、実物が変わります。

## 関連
- [UefnPythonBasics](UefnPythonBasics.md)、[UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)、[UnrealPythonPluginInternals](UnrealPythonPluginInternals.md)
