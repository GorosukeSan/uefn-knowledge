# Unreal Python のエディタ自動化 API（サブシステム・アセットレジストリ・AssetTools・Undo・進捗・非同期）とスレッド / GC / 保存の落とし穴

> 要約: エディタをPythonで操作したいけれど、どのAPIを使えばいいのか、固まったり勝手に保存されたりしないかが気になる、という方向けのまとめです。
> 対象: UEFN v44.10

## はじめに
エディタをPythonで操作するときによく使うのは、`EditorActorSubsystem`、`EditorAssetSubsystem`、`LevelEditorSubsystem`、`AssetRegistry`、`AssetTools`、`EditorLoadingAndSavingUtils`あたりです。変更系スクリプトの形（preview/apply、単一トランザクション）は[PythonEditScriptPattern](PythonEditScriptPattern.md)にまとめています。

気を付けたいことが3つあります。古い資料にある`unreal.EditorLevelLibrary`や`EditorAssetLibrary`（Editor Scripting Utilities）は非推奨で、UEFNのスタブにも`deprecated:`が付いています。動きますが、置き換え先があります。

また、Pythonはエディタのゲームスレッドで同期的に動きます。数千件のループや重い読み込みを1回で回すと、その間はエディタもMCPも応答しません。

保存もスクリプトから簡単にできてしまいます。何がdirtyかを確かめずに保存すると、他の人や他の作業の変更まで書き込んでしまいます。

## 使い方

### 1. サブシステムの取り方
エディタ用は`unreal.get_editor_subsystem(unreal.EditorActorSubsystem)`、エンジン用は`unreal.get_engine_subsystem(...)`で取ります。`get_world_subsystem`はUEFN v43.12にはありません。

主なものは次のとおりです。1〜9は、v43.12のスタブとエディタの読み取りで見た内容です。

| サブシステム / ライブラリ | 主な用途 |
|---|---|
| `EditorActorSubsystem` | `get_all_level_actors`・`get_selected_level_actors`・`set_selected_level_actors`・`spawn_actor_from_class` / `_from_object`・`duplicate_actor(s)`・`destroy_actor(s)`・`set_actor_transform`・`replace_actors_with_class`、`on_new_actors_placed`などのデリゲート |
| `EditorAssetSubsystem` | `load_asset`・`does_asset_exist`・`list_assets`・`find_asset_data`・`duplicate_asset`・`rename_asset`・`delete_asset`・`save_asset(path, only_if_is_dirty=True)`・`save_loaded_asset(s)`・`find_package_referencers_for_asset`・`set_metadata_tag` |
| `LevelEditorSubsystem` | `get_current_level`・`load_level`・`save_current_level`・`save_all_dirty_levels`・ビューポートのカメラ・`is_in_play_in_editor`・`on_map_opened` / `on_pre_save_world` |
| `UnrealEditorSubsystem` | `get_editor_world`・`get_game_world`・`world_to_screen` / `screen_to_world` |
| `EditorLoadingAndSavingUtils` | `get_dirty_map_packages` / `get_dirty_content_packages`・`is_package_dirty`・`save_packages(pkgs, only_dirty)`・`save_dirty_packages(map, content)`・`unload_packages`・`reload_packages` |
| `AssetToolsHelpers.get_asset_tools()` | `create_asset(name, path, class, factory)`・`import_asset_tasks`・`duplicate_asset`・`rename_assets`・`export_assets` |
| `EditorUtilityLibrary` | Content Browserの選択（`get_selected_assets`・`get_selected_asset_data`・`get_current_content_browser_path`） |

ただし、UEFNでは表にあっても、許可リストやValidationで拒否・無効化されるものがあります。プロジェクト外のコンテンツの変更や、Fortniteのクラスの一部です。MCPでできるかどうかは[McpCapabilityMatrix](McpCapabilityMatrix.md)、Pythonで埋めた実例は[UefnPythonBasics](UefnPythonBasics.md)にあります。

### 2. 非推奨の`EditorLevelLibrary`からの置き換え
スタブの`deprecated:`の行をもとにした、置き換え先の対応表です。

| 旧（EditorLevelLibrary） | 新 |
|---|---|
| `get_all_level_actors`・`get_selected_level_actors`・`set_selected_level_actors`・`select_nothing`・`get_actor_reference`・`get_all_level_actors_components` | `EditorActorSubsystem` |
| `get_editor_world`・`get_game_world`・`get/set_level_viewport_camera_info` | `UnrealEditorSubsystem` |
| `load_level`・`new_level`・`save_current_level`・`save_all_dirty_levels`・`pilot_level_actor`・`editor_play_simulate` | `LevelEditorSubsystem` |
| `replace_mesh_components_*`・`join/merge_static_mesh_actors` | `StaticMeshEditorSubsystem` |

`EditorLevelLibrary.spawn_actor_from_class`には、v43.12のスタブでは非推奨の印がありません。それでも`EditorActorSubsystem`に同じものがあるので、そちらを使いましょう。

### 3. アセットレジストリ
```python
ar = unreal.AssetRegistryHelpers.get_asset_registry()
f = unreal.ARFilter(
    class_paths=[unreal.TopLevelAssetPath("/Script/Engine", "BlueprintGeneratedClass")],
    package_paths=["/<Proj>"], recursive_paths=True, recursive_classes=True)
for d in ar.get_assets(f):
    parent = d.get_tag_value("NativeParentClass")   # 例: "/Script/CoreUObject.Class'/Script/FortniteGame.XXX'"
```

アセットレジストリなら、読み込まずに探せます。`AssetData`はメタデータだけで、`get_asset()`を呼んで初めて読み込まれます。起動直後でまだ読み込み中かどうかは、`ar.is_loading_assets()`で確かめてください。

`ARFilter`のPythonで使えるフィールドは、`package_names`・`package_paths`・`soft_object_paths`・`class_paths`・`class_names`・`recursive_paths`・`recursive_classes`・`recursive_classes_exclusion_set`・`include_only_on_disk_assets`です。C++の`TagsAndValues`のような、タグの値での絞り込みはありません。一度取ってから、`get_tag_value`を使ってPython側で絞ってあげます。

UEFN v43.12で数えると、次のような規模です。

- `BlueprintGeneratedClass`は、クラス一致だけで63,344件、`recursive_classes=True`で84,933件です（ルート別の上位は`/Game`が約27,000、コスメティック系のGameFeatureが約16,800）。0.1秒ほどで返ります。
- `Blueprint`クラスのアセットは77件だけです。Fortniteのアセットはクック済み（`AssetData.is_cooked()`がTrue）なので、Blueprint本体は無くBPGCとして見えます。
- 親クラスは、BPGCの`NativeParentClass` / `ParentClass`タグで分かります（`GeneratedClass`タグはNone）。小道具やデバイスを探すときは、先にパスやクラスで絞ってからタグを見ましょう。

クラス階層から探したい場合は、MCPの`ObjectToolset.SearchSubclasses`も使えます（[McpCapabilityMatrix](McpCapabilityMatrix.md)）。

### 4. Undo（トランザクション）
```python
# 断片（`actors` は変更したいアクタのリスト。各自で用意する）
with unreal.ScopedEditorTransaction("Apply layout") as t:
    for a in actors:
        a.set_editor_property(...)
    # 途中でやめるなら t.cancel()
```

`ScopedEditorTransaction`の`with`1回分が、Undoの1段になります。`cancel()`というメソッドもあります。

全部を単一トランザクションにまとめる設計は、[PythonEditScriptPattern](PythonEditScriptPattern.md)の5にあります。

### 5. 進捗表示とキャンセル
```python
# 断片（UE の Python API）。`items` は処理したい要素の配列
with unreal.ScopedSlowTask(len(items), "Processing...") as task:
    task.make_dialog(True)                   # can_cancel=True
    for it in items:
        if task.should_cancel():
            break
        task.enter_progress_frame(1, f"{it}")
        ...
```

使う前に、`hasattr(unreal, "ScopedSlowTask")`でUEFNにあるかを見てください。また、人がいない時間にMCPの`execute_python`の中でダイアログを出すと、閉じる人がいなくなります。ダイアログは、人が画面を見ているときだけ使ってください。

### 6. 長い処理でエディタを止めない
Pythonはゲームスレッドで動くので、処理が戻るまでエディタの描画も入力もMCPの応答も止まります。MCPの`execute_python`では、ループの中で`await asyncio.sleep(0)`を入れて制御を返してあげます。重い呼び出しを1回するより、何回かに分けたほうが安全です。

待ちたいときに`time.sleep`を書くと、`execute_python`では実行前に拒否されます（[UefnPythonBasics](UefnPythonBasics.md)）。`await asyncio.sleep(秒)`を使いましょう。

人が`py`で動かすスクリプトの場合は、次の方法があります。

- `unreal.register_slate_pre_tick_callback` / `register_slate_post_tick_callback`が、v43.12にあります（`hasattr`で確認）。毎フレーム少しずつ進める例を下に置きました。登録を外す関数があるかも、先に`hasattr`で見てください。Tkinterをこれで回す方法は[PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)にあります。
- `toolset_registry.execute_tool`を待つなら、エディタのイベントループに`asyncio.run_coroutine_threadsafe`で載せます（[ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)）。

tickコールバックやデリゲートを登録したら、ハンドルを保存して、使い終わったときもエラーで止まったときも必ず外してください。

```python
# 断片（UE の Python API）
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
別スレッドに出していいのは、`unreal`を使わない処理です。純粋な計算、ファイルの読み書き、HTTP（UEFN外のMCPクライアント）などですね。結果はキューで受けて、tickコールバックかイベントループでゲームスレッドに戻します（[PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)）。

### 8. GCとオブジェクトの寿命
パッケージをアンロードするときは、先に`del asset`でPython側の参照を外してから`unload_packages`します（[UefnPythonBasics](UefnPythonBasics.md)）。

手動で呼ぶ`unreal.collect_garbage()`や`unreal.purge_object_references(obj)`もあります。他の作業中のエディタでは呼ばないでください。

### 9. 保存とdirty
保存する前に、`EditorLoadingAndSavingUtils.get_dirty_map_packages()`と`get_dirty_content_packages()`で何がdirtyかを見ます。`save_packages(pkgs, True)`するのは、一覧が自分の変更分だけのときだけです（[McpCapabilityMatrix](McpCapabilityMatrix.md)の「entityパッケージの保存」）。アセット1つなら、`EditorAssetSubsystem.save_asset(path, only_if_is_dirty=True)`で足ります。

`get_editor_property`の戻り値を直接書き換えた場合の扱いは、[UnrealPythonReflectionModel](UnrealPythonReflectionModel.md)の4にあります。

変更系スクリプトは保存まではせず、人が確認してから保存します（[PythonEditScriptPattern](PythonEditScriptPattern.md)）。ビルドできない状態で保存すると、componentが消えてしまいます（[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)）。

### 10. OBJを取り込んで小さなメッシュを作る
v44.00では、`AssetImportTask`で取り込むと、メッシュとは別に、同じ名前の末尾に1の付いたprefabができることがあります。取り込みの前後で一覧を比べてみてください。

自動のLODが、目などの小さな部品を消してしまうこともあります。`StaticMeshEditorSubsystem`でNaniteを切って（`set_nanite_settings`）、`remove_lods`で1段にします。

UVの無いOBJを取り込むと、エンジンのensure（`UVs.IsValidIndex`）がログに残ります。メッシュはできますが、UVを付けておくほうが安全です。

### 11. 保存は、ほかの作業の未保存も巻き込む
1つのエディタを複数のAIセッションや人で使っていると、dirtyの一覧に他人の物が混ざります。一覧を見た直後に保存しても、その間に増えた物が入ることがあります。

そのため、自分のパッケージ名で絞ってから`save_packages`に渡してください。同じプロジェクトの物かどうかを見るだけでは足りません。

もしエディタが落ちた場合は、保存前の変更が戻っています。コードだけでなく、配置と設定値も読み戻してください。

### 12. 作ったばかりの未保存アセットを消す
`create_asset`や、MCPの作成・取り込み（`bSave`なし）で作った未保存のアセットは、`EditorAssetLibrary.delete_asset(パス)`では消えず、Falseが返ります（v44.10）。`unreal.find_object(None, "<パス>.<名前>")`で取って、`delete_loaded_asset(obj)`すると消えます。

最後に、空フォルダの削除（`delete_directory`）とdirtyの一覧で、残っていないことを確かめます。

```python
# 断片（中身は自分のアセットに置き換える。消したら戻せない）
import unreal

path = "/MyProject/_Check/M_Temp"   # このスクリプトで作った未保存アセット
name = path.rsplit("/", 1)[1]
obj = unreal.find_object(None, f"{path}.{name}")
if obj:
    unreal.EditorAssetLibrary.delete_loaded_asset(obj)
```

### 13. v44.10で使えたGeometry Scriptと物理アセットのAPI
- **UVの自己重なり**: `GeometryScript_MeshRepair.find_self_overlapping_uv_islands(mesh, uv_channel)`が「自分と重なるUVの島」を返し、`repair_self_overlapping_uv_islands(mesh, uv_channel, GeometryScriptUVOverlapRepairOptions)`で直します。`method`は`SPLIT`（継ぎ目を足して分ける。既定）と`RECOMPUTE`（その部分のUVを作り直す）です。直した後は詰め直されないので、続けてRepackしてください（説明文より）。球を平面に投影して重ねた島1つは、どちらの方法でも直せて、直した後の検出は0になります。違う島どうしの重なりは対象外です。
- **メッシュの健康診断**: `GeometryScript_MeshQueries.get_mesh_inspection_summary(mesh)`が、頂点と三角形の数、境界、bowtie、縮退三角形、UVチャンネルごとの継ぎ目などを1回で返します。
- **XAtlas**: `GeometryScriptXAtlasOptions`には`fix_winding`（既定False）があります。UVAtlas方式は`GeometryScript_EditorMeshUVs.auto_generate_uv_atlas_mesh_u_vs`です（エディタ専用）。
- **物理アセット**: `unreal.get_editor_subsystem(unreal.FortPhysicsAssetEditorSubsystem)`で取ります。エンジン側の`PhysicsAssetEditorSubsystem`はクラスはありますが、取得するとNoneです。テーパーカプセルは`get_tapered_capsule_properties(pa, body, index)`で中心、回転、半径2つ、長さが読めて、凸包は`get_convex_properties`で頂点が読めます。形ごとの数は`get_primitive_count`です。`create_body`などのオプションは`FortPhysicsAssetCreateBodyOptions`です（エンジン側の型を渡すと変換エラー）。`PhysicsAssetFactory`からの新規作成はNoneになり、作れません。
- `PhysicsAsset`の`skeletal_body_setups`は、Pythonからは読めません（プロパティが無いと言われます）。形の情報は上のSubsystemから読んでください。

## やりがちな失敗
- 非推奨の`EditorLevelLibrary`を新しく書いてしまう。
- アセットレジストリで全件取ってから、`get_asset()`で全部読み込む（85,000件のBPGCを読み込むことになります）。
- `execute_python`で`await asyncio.sleep(0)`を挟まずに数千件を回す、`time.sleep`で待つ。
- dirtyの一覧を見ずに`save_dirty_packages(True, True)`する。

## 関連
- [UefnPythonBasics](UefnPythonBasics.md)、[UnrealPythonReflectionModel](UnrealPythonReflectionModel.md)、[UnrealPythonPluginInternals](UnrealPythonPluginInternals.md)、[PythonEditScriptPattern](PythonEditScriptPattern.md)
