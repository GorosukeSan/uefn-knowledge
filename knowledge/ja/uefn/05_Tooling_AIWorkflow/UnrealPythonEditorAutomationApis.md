# Unreal Python のエディタ自動化 API（サブシステム・アセットレジストリ・AssetTools・Undo・進捗・非同期）とスレッド / GC / 保存の落とし穴

> 要約: エディタを Python で操作するときに主に使う API（`EditorActorSubsystem`・`EditorAssetSubsystem`・`LevelEditorSubsystem`・`AssetRegistry`・`AssetTools`・`EditorLoadingAndSavingUtils`）と、旧 `EditorLevelLibrary` からの置き換え、`ScopedEditorTransaction` / `ScopedSlowTask`、長い処理でエディタを止めない書き方（`await asyncio.sleep(0)`・tick コールバック）、保存と dirty の扱いをまとめた。UEFN ではクック済みの Fortnite のアセットが約 85,000 件の `BlueprintGeneratedClass` として見える。変更系スクリプトの型（preview/apply・単一トランザクション）は [PythonEditScriptPattern](PythonEditScriptPattern.md)。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（UEFN v43.12 のスタブとエディタでの読み取り確認。実際に変更を加えた確認ではない）

## 問題 / 背景
- 古い資料の `unreal.EditorLevelLibrary` / `EditorAssetLibrary`（Editor Scripting Utilities）は非推奨で、UEFN のスタブにも `deprecated:` が付いている。動くが、置き換え先がある。
- Python はエディタのゲームスレッドで同期的に動く。数千件のループや重い読み込みを 1 回で回すと、その間エディタも MCP も応答しない。
- 保存はスクリプトから簡単にできてしまう。何が dirty かを確かめずに保存すると、他の人や他の作業の変更まで書き込む。

## 解決策

### 1. サブシステムの取り方
- エディタ用: `unreal.get_editor_subsystem(unreal.EditorActorSubsystem)`。エンジン用: `unreal.get_engine_subsystem(...)`。`get_world_subsystem` は UEFN v43.12 には無い（片側だけ確認・v43.12）。
- 主なもの（UEFN v43.12 の `dir` で確認したメソッドの一部）:
  | サブシステム / ライブラリ | 主な用途 |
  |---|---|
  | `EditorActorSubsystem` | `get_all_level_actors`・`get_selected_level_actors`・`set_selected_level_actors`・`spawn_actor_from_class` / `_from_object`・`duplicate_actor(s)`・`destroy_actor(s)`・`set_actor_transform`・`replace_actors_with_class`、`on_new_actors_placed` などのデリゲート |
  | `EditorAssetSubsystem` | `load_asset`・`does_asset_exist`・`list_assets`・`find_asset_data`・`duplicate_asset`・`rename_asset`・`delete_asset`・`save_asset(path, only_if_is_dirty=True)`・`save_loaded_asset(s)`・`find_package_referencers_for_asset`・`set_metadata_tag` |
  | `LevelEditorSubsystem` | `get_current_level`・`load_level`・`save_current_level`・`save_all_dirty_levels`・ビューポートのカメラ・`is_in_play_in_editor`・`on_map_opened` / `on_pre_save_world` |
  | `UnrealEditorSubsystem` | `get_editor_world`・`get_game_world`・`world_to_screen` / `screen_to_world` |
  | `EditorLoadingAndSavingUtils` | `get_dirty_map_packages` / `get_dirty_content_packages`・`is_package_dirty`・`save_packages(pkgs, only_dirty)`・`save_dirty_packages(map, content)`・`unload_packages`・`reload_packages` |
  | `AssetToolsHelpers.get_asset_tools()` | `create_asset(name, path, class, factory)`・`import_asset_tasks`・`duplicate_asset`・`rename_assets`・`export_assets` |
  | `EditorUtilityLibrary` | Content Browser の選択（`get_selected_assets`・`get_selected_asset_data`・`get_current_content_browser_path`） |
- UEFN では、上にあっても**許可リスト・Validation で拒否・無効化**されるものがある（プロジェクト外のコンテンツの変更、Fortnite のクラスの一部）。MCP の可否は [McpCapabilityMatrix](McpCapabilityMatrix.md)、Python で埋めた実例は [UefnPythonBasics](UefnPythonBasics.md)。

### 2. 非推奨の `EditorLevelLibrary` からの置き換え
UEFN v43.12 のスタブの `deprecated:` 行（片側だけ確認・v43.12）:
| 旧（EditorLevelLibrary） | 新 |
|---|---|
| `get_all_level_actors`・`get_selected_level_actors`・`set_selected_level_actors`・`select_nothing`・`get_actor_reference`・`get_all_level_actors_components` | `EditorActorSubsystem` |
| `get_editor_world`・`get_game_world`・`get/set_level_viewport_camera_info` | `UnrealEditorSubsystem` |
| `load_level`・`new_level`・`save_current_level`・`save_all_dirty_levels`・`pilot_level_actor`・`editor_play_simulate` | `LevelEditorSubsystem` |
| `replace_mesh_components_*`・`join/merge_static_mesh_actors` | `StaticMeshEditorSubsystem` |
- `EditorLevelLibrary.spawn_actor_from_class` は v43.12 のスタブでは非推奨の印が無いが、`EditorActorSubsystem` に同じものがあるのでそちらを使う。

### 3. アセットレジストリ
```python
ar = unreal.AssetRegistryHelpers.get_asset_registry()
f = unreal.ARFilter(
    class_paths=[unreal.TopLevelAssetPath("/Script/Engine", "BlueprintGeneratedClass")],
    package_paths=["/<Proj>"], recursive_paths=True, recursive_classes=True)
for d in ar.get_assets(f):
    parent = d.get_tag_value("NativeParentClass")   # 例: "/Script/CoreUObject.Class'/Script/FortniteGame.XXX'"
```
- 読み込まずに探せる（`AssetData` はメタデータだけ。`get_asset()` で初めて読み込む）。`ar.is_loading_assets()` で起動直後の読み込み中かを確かめる。
- `ARFilter` の Python で使えるフィールド（UEFN v43.12）: `package_names`・`package_paths`・`soft_object_paths`・`class_paths`・`class_names`・`recursive_paths`・`recursive_classes`・`recursive_classes_exclusion_set`・`include_only_on_disk_assets`。**タグの値での絞り込み（C++ の `TagsAndValues`）は Python の `ARFilter` に無い。**取ってから `get_tag_value` で Python 側で絞る（片側だけ確認・v43.12）。
- UEFN の数（片側だけ確認・v43.12、読み取り確認）:
  - `BlueprintGeneratedClass`: クラス一致だけで 63,344 件、`recursive_classes=True` で 84,933 件（ルート別の上位は `/Game` 約 27,000、コスメティック系の GameFeature 約 16,800）。0.1 秒ほどで返る。
  - `Blueprint` クラスのアセット: 77 件だけ。Fortnite のアセットはクック済み（`AssetData.is_cooked()` が True）で、Blueprint 本体は無く BPGC として見える。
  - 親クラスは BPGC の `NativeParentClass` / `ParentClass` タグで分かる（`GeneratedClass` タグは None）。小道具・デバイスを探すときは、まずパスやクラスで絞ってからタグを見る。
- クラス階層から探すなら MCP の `ObjectToolset.SearchSubclasses` も使える（[McpCapabilityMatrix](McpCapabilityMatrix.md)）。

### 4. Undo（トランザクション）
```python
# 断片（`actors` は変更したいアクタのリスト。各自で用意する）
with unreal.ScopedEditorTransaction("Apply layout") as t:
    for a in actors:
        a.set_editor_property(...)
    # 途中でやめるなら t.cancel()
```
- 1 回の `with` が Undo の 1 段になる。UEFN v43.12 に `cancel()` もある（片側だけ確認・v43.12）。
- 単一トランザクションにまとめる設計は [PythonEditScriptPattern](PythonEditScriptPattern.md) の 5。

### 5. 進捗表示とキャンセル
```python
# 断片・未検証（v44.00。UEFN にあると確かめていない API）。`items` は処理したい要素の配列
with unreal.ScopedSlowTask(len(items), "Processing...") as task:
    task.make_dialog(True)                   # can_cancel=True
    for it in items:
        if task.should_cancel():
            break
        task.enter_progress_frame(1, f"{it}")
        ...
```
- 人がいない時間に MCP の `execute_python` の中でダイアログを出すと、閉じる人がいない。ダイアログを使うなら人が見ているときだけにする。

### 6. 長い処理でエディタを止めない
- Python はゲームスレッドで動き、戻るまでエディタの描画・入力・MCP の応答が止まる。
- MCP の `execute_python` では、ループの中で `await asyncio.sleep(0)` を入れて制御を返す。重い 1 回の呼び出しより、呼び出しを分ける。
- `time.sleep` は `execute_python` では実行前に拒否される（[UefnPythonBasics](UefnPythonBasics.md)）。待つなら `await asyncio.sleep(秒)`。
- 人が `py` で動かすスクリプトでは:
  - `unreal.register_slate_pre_tick_callback` / `register_slate_post_tick_callback` は UEFN v43.12 に存在する（`hasattr` での確認）。毎フレーム少しずつ進める使い方の例を下に示すが、UEFN での実行は未検証（v43.12）。Tkinter をこれで回す方法は [PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)。
  - `toolset_registry.execute_tool` を待つなら、エディタのイベントループに `asyncio.run_coroutine_threadsafe` で載せる（[ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)）。
- tick コールバックやデリゲートは登録したまま残る。エラーで止まったスクリプトでも残るので、ハンドルを保存して必ず外す（未検証）。

```python
# 断片・未検証（UEFN での実行は未確認。`handle` を返す仕様と `unregister_slate_post_tick_callback(handle)` の挙動は UEFN で確かめていない）
import unreal

state = {"i": 0}
items = list(range(1000))  # 処理対象

def on_tick(delta_seconds):
    try:
        # 毎フレーム少しだけ進める
        for _ in range(20):
            if state["i"] >= len(items):
                unreal.unregister_slate_post_tick_callback(handle)
                return
            # items[state["i"]] を処理する
            state["i"] += 1
    except Exception:
        unreal.unregister_slate_post_tick_callback(handle)   # エラーで止まっても登録を残さない
        raise

handle = unreal.register_slate_post_tick_callback(on_tick)
```

### 7. スレッド
- 別スレッドで良いのは、`unreal` を使わない純粋な計算・ファイル読み書き・HTTP（UEFN 外の MCP クライアント）。結果はキューで受けて、tick コールバックかイベントループでゲームスレッドに戻す（[PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)）。

### 8. GC とオブジェクトの寿命
- パッケージをアンロードするときは、`del asset` で Python 側の参照を外してから `unload_packages` する（[UefnPythonBasics](UefnPythonBasics.md)）。
- 手動で `unreal.collect_garbage()`・`unreal.purge_object_references(obj)` もある（UEFN にある）。実行した影響は未検証なので、他の作業中のエディタでは呼ばない。

### 9. 保存と dirty
- 何が dirty かを先に見る: `EditorLoadingAndSavingUtils.get_dirty_map_packages()` と `get_dirty_content_packages()`。**一覧が自分の変更分だけのときだけ** `save_packages(pkgs, True)`（[McpCapabilityMatrix](McpCapabilityMatrix.md) の「entity パッケージの保存」）。
- アセット 1 つなら `EditorAssetSubsystem.save_asset(path, only_if_is_dirty=True)`。
- `get_editor_property` の戻り値を直接書き換えた変更の扱いは [UnrealPythonReflectionModel](UnrealPythonReflectionModel.md) の 4。
- 変更系スクリプトは保存しない（人が確認して保存する。[PythonEditScriptPattern](PythonEditScriptPattern.md)）。ビルドできない状態での保存は component が消える（[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)）。

## アンチパターン
- 非推奨の `EditorLevelLibrary` を新しく書く。
- アセットレジストリで全件取ってから `get_asset()` で全部読み込む（85,000 件の BPGC を読み込むことになる）。
- `execute_python` で数千件を `await asyncio.sleep(0)` なしに回す、`time.sleep` で待つ。
- dirty の一覧を見ずに `save_dirty_packages(True, True)` する。

## 関連
- [UefnPythonBasics](UefnPythonBasics.md)、[UnrealPythonReflectionModel](UnrealPythonReflectionModel.md)、[UnrealPythonPluginInternals](UnrealPythonPluginInternals.md)、[PythonEditScriptPattern](PythonEditScriptPattern.md)
