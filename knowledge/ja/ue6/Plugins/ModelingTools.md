# Modeling Mode / Geometry Script: エディタでメッシュを作る・スクリプトで作る

> 要約: UE6のエディタの中でメッシュを作りたい、Pythonで自動で作りたい人向けです。作ったものが自動保存されない、原点が底面でずれる、などの引っかかる所もまとめています。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

UE6では、Geometry Scriptが正式版で、Modeling Modeとツール群はBetaです。仕組みは3つの層に分かれています。

| 層 | 中身 |
|---|---|
| メッシュのデータ | `UDynamicMesh`、`UDynamicMeshComponent`、`DynamicMeshActor`（エンジン本体にあり常に使える） |
| 画面のツール | Modeling Mode（約100個。形の追加、PolyEdit、ブーリアン、リメッシュ、スカルプト、UV、ベイク、LODなど） |
| スクリプト | Geometry Script（BlueprintとPython） |

何も足していないプロジェクトでも、Modeling ModeとGeometry Scriptが使えました。既定で有効なスケルタルメッシュ編集プラグインが、依存で有効にしてくれるためです。

## PythonでメッシュをStatic Meshにする

```python
import unreal

Primitives = unreal.GeometryScript_Primitives
mesh = unreal.DynamicMesh()
options = unreal.GeometryScriptPrimitiveOptions()
origin = unreal.Transform()

# box と cylinder は底面が原点。くり抜く円柱は少し下から通す
Primitives.append_box(mesh, options, origin, 200, 200, 100)
tool = unreal.DynamicMesh()
Primitives.append_cylinder(tool, options, unreal.Transform(location=[0, 0, -50]), 50, 300)
unreal.GeometryScript_MeshBooleans.apply_mesh_boolean(
    mesh, origin, tool, origin,
    unreal.GeometryScriptBooleanOperation.SUBTRACT,
    unreal.GeometryScriptMeshBooleanOptions())

unreal.GeometryScript_Normals.recompute_normals(mesh, unreal.GeometryScriptCalculateNormalsOptions())

# アセット化（エディタ専用）。戻り値はタプルで、保存は別に行う
path = "/Game/Modeling/SM_Drilled"
asset, outcome = unreal.GeometryScript_NewAssetUtils.create_new_static_mesh_asset_from_mesh(
    mesh, path, unreal.GeometryScriptCreateNewStaticMeshAssetOptions())
unreal.EditorAssetLibrary.save_asset(path, only_if_is_dirty=False)
```

箱を円柱でくり抜いて、Static Meshアセットとして保存する例です。`append_box`と`append_cylinder`は底面が原点なので、くり抜く円柱は少し下から通しています。ここを忘れると、ブーリアンの位置がずれやすいです。

レベルに直接置きたい場合は、`DynamicMeshActor`をspawnして、`get_dynamic_mesh_component().get_dynamic_mesh()`に形を足します。レベルを保存すれば、メッシュも残ります。一時的なメッシュを使い回すなら、`DynamicMeshPool`の`request_mesh` / `return_all_meshes`があります。

パラメータを変えるたびに作り直すアクタは、Blueprintで`GeneratedDynamicMeshActor`を親にします（エディタ専用）。また、`apply_perlin_noise_to_mesh2`は既定の強さだと数単位しか動かないので、`base_layer`を変えてあげます。

## Modeling Modeで作ったものの保存先

既定では、生成アセットは自動フォルダ（`_GENERATED`）に作られ、**自動保存されません**。場所や形式はエディタ設定で変えられます。

Modeling Modeのツールは対話操作用で、Pythonからは動かせません。スクリプトで作りたい場合はGeometry Scriptを使いましょう。

## MCPのGeometryToolset

GeometryToolsetはExperimentalですが、既定で有効です。`DynamicMeshComponent`にbox・cylinder・sphere・cone・torus・discを足せます。

ツールセット名は`geometry_toolset.geometry_ops.GeometryTools`で、`component`と`transform`は必須です。負の寸法はエラーになります。

プラグインの説明にはspawnやブーリアンもありますが、実際にあるのは形を追加する6関数だけです。それ以外をしたい場合は、Python実行ツールでGeometry Scriptを直接呼びます。

## 中の作りと変更点

Geometry Scriptの関数は、`UDynamicMesh`を受けて同じメッシュを返すので、処理をつなげて書けます。C++では`ProcessMesh`で読み、`EditMesh`か`SetMesh`で書きます。

UE6では、DynamicMeshの付属属性を名前とスコープのキーで引くようになりました。旧関数は常に空を返すので、`GetAllAttachedAttributes()`を使います。また、ツールのメッシュ選択はGPUピッキングに作り直され、CPUレイキャストの選択は削除されました。自作ツールが古い関数を使っていると、警告が出ます。

## アセットにするときの注意

`create_new_static_mesh_asset_from_mesh`で作ったメッシュは、Naniteが既定で無効です。[Interchange](Interchange.md)の取り込みは既定で有効なので、同じつもりでいると違いが出ます。

アセット化の関数はエディタ専用で、パッケージ版では使えません。VerseにはDynamicMeshやGeometry ScriptのAPIが見当たらないので、Scene Graphで使う場合は先にStatic Meshアセットにしてあげます（推測）。

## 確認したこと
- エディタで確認: PythonでStatic Meshを作る例、MCPのGeometryToolset、原点とNaniteの注意。
- ソースで確認: `GeneratedDynamicMeshActor`、UE6の変更点と、上に挙げていない内容。

## 関連
- [Interchange](Interchange.md)
- [Landscape](Landscape.md)
