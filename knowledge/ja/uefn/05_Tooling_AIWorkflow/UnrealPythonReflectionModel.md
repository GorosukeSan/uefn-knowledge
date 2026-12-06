# Unreal Python のリフレクションの対応（型・プロパティの読み書き・コンテナ・Python で型を作る）

> 要約: `unreal` モジュールの型は C++ のリフレクション情報から実行時に作られる。`get_editor_property` が返す構造体は「コピー」ではなく**持ち主のメモリへの参照**として返ること（書き換えると実物が変わる）、`set_editor_property` での書き込み、名前・文字列・コンテナの扱いをまとめた。UEFN v43.12 のエディタで確認した結果を書く。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（エディタでの読み取り確認。確認で変えた値はすぐ元に戻した）

## 問題 / 背景
- **`get_editor_property` が返す構造体は、その場のコピーではない。** UEFN v43.12 で、配置済みアクタのルートコンポーネントの `relative_location` を `get_editor_property` で取り、戻り値の `.x` を書き換えたら、**アクタ側の値がそのまま変わった**（通知もトランザクションも dirty も無し。ワールド位置は更新されない）。読み取りのつもりのコードがレベルを書き換える（片側だけ確認・v43.12）。
- 一般の資料には「構造体は値渡しなので、取り出して直したら set し直す」とだけ書かれていることが多く、上の参照の性質が抜けている。

## 解決策

### 1. 型とプロパティの見え方
- Unreal の型は `unreal.<名前>` として見える。Blueprint のクラスは `unreal.load_class(None, ".../X.X_C")` などで取る。
- UENUM の値は大文字のスネークケース（例 `unreal.ComponentMobility.MOVABLE`、`.value` = 2、`.name` = "MOVABLE"。片側だけ確認・v43.12）。
- UEFN では、Python から見えても**許可リスト**で書き込みを拒否されるものがある（[UefnPythonBasics](UefnPythonBasics.md) の「触らないもの」）。

### 2. 名前・文字列の型
- `unreal.Name`: 大文字小文字を区別しない比較（`unreal.Name('Abc') == 'abc'` は True。片側だけ確認・v43.12）。
- `str` は文字列として渡せる。
- パス: クラスは `TopLevelAssetPath('/Script/Engine', 'BlueprintGeneratedClass')`、アセットは `SoftObjectPath`。アセットレジストリの `object_paths` は使わず `soft_object_paths`（UEFN の `ARFilter` に `object_paths` は無い。片側だけ確認・v43.12）。

### 3. プロパティの読み書き: `set_editor_property` を使う
- エディタのデータを変えるときは `set_editor_property` を使う。属性代入（`obj.foo = v`）との違いや、変更通知・Undo の記録が UEFN でどう働くかは未検証。
- UEFN v43.12（片側だけ確認）: `get_console_variable_int_value("Editor.Scripting.EnforceEditorPropertyAccess")` は 0。未検証: このコンソール変数が存在して 0 なのか、存在しないので 0 が返ったのかは区別できていない。通知・Undo が付くとは仮定せず、書いたあとは読み戻す。
- Verse のフィールド（Scene Graph の component の @editable など）は `get_editor_property` で読めない。`toolset_registry.execute_tool` で `EntityToolset` を使う（[ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)）。

### 4. 構造体とコンテナは「持ち主への参照」で返る
- 構造体（`relative_location` など）を `get_editor_property` で取ると、持ち主のメモリを指すラッパーとして返る。**戻り値を書き換えると持ち主が直接変わる**（構造体で確認）。Array / Set / Map が参照で返るかは未検証（v43.12）。
- UEFN で起きたこと（片側だけ確認・v43.12）: `loc = comp.get_editor_property("relative_location"); loc.x = loc.x + 12345` の後、`comp.get_editor_property("relative_location").x` は書き換えた値になった。アクタのワールド位置（`get_actor_location()`）は元のままだった（トランスフォームの再計算が走らない）。`get_dirty_map_packages()` は空のまま（保存すれば書き換えた値が残りうる）。
- 一方、**関数の戻り値は値（コピー）**。`actor.get_actor_location()` などを書き換えても実物は変わらない。
- 純粋な Python 変数どうしの代入も参照: `w = v; w.x = 9` で `v.x` も 9（片側だけ確認・v43.12）。
- 原則:
  - 調べるだけのときは `.copy()` を取ってから触るか、触らない。
  - 変えるときは、コピーを直して `set_editor_property("名前", 新しい値)` で書き戻す。
  ```python
  # 断片（`comp` は取得済みのコンポーネント）
  loc = comp.get_editor_property("relative_location").copy()
  loc.x += 100
  with unreal.ScopedEditorTransaction("Move"):
      comp.set_editor_property("relative_location", loc)
  ```
  - アクタの移動は `set_actor_location` などの関数か、`EditorActorSubsystem.set_actor_transform` を使う（関数はトランスフォームを更新する）。

### 5. コンテナ
- `unreal.Array(型)`・`unreal.Set(型)`・`unreal.Map(キー型, 値型)`。Python の list / set / dict をそのまま引数に渡すと変換される。
- 演算の癖（`+=` は Array のまま、Set の `+=` は TypeError、大小比較は不可）は [UefnPythonBasics](UefnPythonBasics.md) の表（片側だけ確認・v43.00）。
- 要素の型は固定。違う型を入れると変換エラーになる。
- プロパティから取った Array に `append` したときに持ち主の配列が変わるかは未検証（v43.12）。書き戻しは `set_editor_property`。

### 6. オブジェクト・クラスの取得
- `unreal.load_object(None, "/Path/Asset.Asset")`、`unreal.load_class(None, "/Path/BP.BP_C")`、`unreal.find_object(None, "<完全パス>")`（読み込み済みのものだけ）、`unreal.load_asset("/Path/Asset")`、`unreal.new_object(型, outer=None, name=None)`。いずれも UEFN にある（片側だけ確認・v43.12）。
- Blueprint クラスの Python 型: `unreal.get_blueprint_generated_types([".../BP.BP_C"])`（UEFN にある）。
- UEFN の Fortnite 側のアセットはクック済みの `BlueprintGeneratedClass`（`AssetData.is_cooked()` が True。片側だけ確認・v43.12）。Blueprint のアセット（`Blueprint` クラス）は 77 件だけで、ほぼ全部が BPGC として見える（[UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md) の 3）。

### 7. デリゲート
- `on_*` という名前のデリゲートは `dir` で探す（UEFN v43.12 の `LevelEditorSubsystem` には `on_map_opened`・`on_pre_save_world` などがある）。
- 登録したものはエディタを閉じるまで残る。MCP の `execute_python` は呼ぶたびに名前空間が変わるので、外す手段（ハンドルや関数への参照）をモジュールに保持しておかないと二重登録になる。未検証: UEFN でデリゲートに登録した動作は試していない（他の作業中のエディタに常駐物を残さないため）。

### 8. Python で型を作る（`@unreal.uclass` など）
- UEFN v43.12: `uclass` ほかのデコレータ、`unreal.ToolsetDefinition`、`toolset_registry.tool_call`・`registration.Registration` は**存在する**（片側だけ確認・v43.12。`hasattr` / `dir` で確認）。
- 未検証: 実際にクラスを定義・登録できるか、MCP から呼べる Toolset を作れるか（作業中のエディタに型を残すため試していない）。[McpCapabilityMatrix](McpCapabilityMatrix.md) の「Python で Toolset を自作 ×（v42 系）」は、少なくとも部品は v43.12 にある。起動スクリプトが走らない（[UnrealPythonPluginInternals](UnrealPythonPluginInternals.md) の 3）ので、作れても毎回エディタを開いた後に定義し直す必要がある。

## アンチパターン
- 「読むだけ」のつもりで `get_editor_property` の戻り値の構造体・配列を書き換える（実物が通知なしで変わる）。

## 関連
- [UefnPythonBasics](UefnPythonBasics.md)、[UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)、[UnrealPythonPluginInternals](UnrealPythonPluginInternals.md)
