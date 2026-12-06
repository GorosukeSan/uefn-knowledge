# MCP の entity / アクタ / アセット操作の癖

> 要約: `EntityEditor.SceneGraphEditorSubsystem`（v43.x の EntityToolset / PrefabToolset）・`ObjectToolset`・`LevelToolset`・`AssetToolset` で entity やアクタを作る・動かす・読むときに必ず踏む落とし穴と回避手順。MCP でレベルを組むとき参照する。CreateEntity / SetEntityTransform の手順はこのページが正本（座標系の対応は [02_SceneGraphDesign/CoordinatesAndBpConversion](../02_SceneGraphDesign/CoordinatesAndBpConversion.md)）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（個々の癖は v43.x のエディタでの実測。v44.00 の新しいツールでは確かめていない。下の「v44.00 での読み替え」）

## 問題 / 背景
MCP の Scene Graph 系ツールには、ドキュメントに無い暗黙の挙動がある。知らずに使うと位置が数百 m ずれる、スケールが 1 に戻る、名前が変わる、Validation で落ちる。

## 解決策

### v44.00 での読み替え
| v43.x（このページの記録の大半） | v44.00 |
|---|---|
| `ValkyrieToolset.EntityToolset.*`、`PrefabToolset.*` | `EntityEditor.SceneGraphEditorSubsystem.*`（CreateEntity / RenameEntity / ReparentEntity / SetEntityTransform / AddComponent / CreatePrefab / ApplyPrefabEdits など、名前は同じ） |
| `EntityToolset.FindEntities` | `ListEntities`（`instanceOfPrefabFilter`・`maxResults` 付き）、`DescribeWorld` |
| `EntityToolset.Get/SetComponentProperty`・`ListComponentProperties` | v44.00 の一覧に無い。component を `ObjectToolset.ListProperties / GetProperties / SetProperties` の instance に渡す（ツールの説明文より。未検証） |
| `DeviceToolset.PlaceDevice` | `LevelToolset.AddToSceneFromAsset`（片側だけ確認（v44.00 MCP 実行）） |
| `DeviceToolset.SetDeviceProperty` | `ObjectToolset.SetProperties`（Verse デバイスの設定は `Script` サブオブジェクト。片側だけ確認（v44.00 MCP 実行）） |
| `DeviceToolset.*ClassicDeviceOption*`・配線 | `CreativeDeviceTools.CreativeDeviceSubsystem` |
| `VerseToolset.Move / Delete / WriteFile` | `SolarisEditor.VerseSourceEditorSubsystem.Move / Delete / WriteFile` |
| `ProgrammaticToolset.execute_tool_script` | `execute_python` の中から `call_tool`（ツールの説明文より。未検証） |
| `ObjectTools.*` / `SceneTools.*` / `AssetTools.*` / `ActorTools.*`（v42 系の略記） | `EditorToolset.ObjectToolset` / `LevelToolset` / `AssetToolset` / `ActorToolset` |

- 新しいツールの説明文から分かること（未検証）: SceneGraphEditorSubsystem のツールは「ハンドル」を受け取り、配置済みは `ListEntities` か `DescribeWorld`（MaxEntities 0）、prefab は `ListPrefabs` / `GetPrefab` から得る。メッシュを見せるときは素の `mesh_component` ではなく、アセット名の付いた生成 component クラス（`ListComponentClasses` で名前検索）を付ける。`SetEntityTransform` は transform component が無ければ足す。
- v44.00 のリリースノートで、entity / prefab の名前は Verse の識別子の規則に従うと告知されている（`Door 01` や `1stDoor` は不可。新しく作るものから）。下の「名前末尾の数字が削られる」と合わせ、英字で始まる名前にする。
- v44.00 のリリースノートで、component の付け替え（作った entity 以外への `AddComponents`、entity 間の移動）は v44.00 では `LogEntity: Error` が出るだけで、今後禁止されると告知されている。

### CreateEntity
- **名前末尾の数字は削られる**（`Item_01` → `Item_`）。数字は前に置くか末尾を文字にする（例 `A_Item`、`01_Item`）。表示名には `_<ランダム>_<数字>` の接尾辞が付く（例 `BK_Item_97jua076r34c3_1136222178`）ので、名前で探すときは接頭辞で照合する。
- **親を指定すると transform は親相対**。親指定とワールド座標を同時に渡すと親の Transform が加算される。v43.00 でも同じで、ツールの説明に「ワールド」とあっても親相対になる。親の下に作るときは、作成後に `SetEntityTransform` で置き直す（片側だけ確認（v43.00 エディタ））。
- 定型: 作成 → `SetEntityTransform` でワールド値（回転・スケール込み）を入れ直す → `GetEntityTransform` で読み戻す。
- 中身の無いエラーを返しても作られていることがある → 存在確認してから作り直す。
- 改名・親の付け替えは `RenameEntity` / `ReparentEntity` でできる（v43.00 の実測）。**どちらも entity のオブジェクトパスが変わる**ので、以後は返り値の refPath を使う。アウトライナーのフォルダ移動はできない。`ReparentEntity` はワールド transform を保つ（多数の entity で位置のずれは出なかった。片側だけ確認（v43.00 エディタ））。
- 親を動かすと子も動く → 先に子の座標を控えて、親移動後に戻す。
- 薄い板（床の区切りなど）がちらつくのは z-fighting。3cm ほど持ち上げて厚くする。

### entity パッケージの保存（片側だけ確認（v43.00 エディタ）。v44.00 では未検証）
- entity は `AssetToolset.SaveAsset` / `IsDirty` にも `LevelToolset.SaveActor` にも「Asset does not exist」で見つからない。
- `execute_python` で保存する。一覧を先に出し、**自分が変えたものだけ**であることを確かめてから保存する（他の人のロック中パッケージを巻き込まない）。子 entity は親 entity のパッケージの中に保存される。
```python
import unreal
dirty = unreal.EditorLoadingAndSavingUtils.get_dirty_content_packages() + unreal.EditorLoadingAndSavingUtils.get_dirty_map_packages()
print([p.get_name() for p in dirty])
unreal.EditorLoadingAndSavingUtils.save_packages(dirty, True)
```

### prefab（v44.00 は SceneGraphEditorSubsystem。記録は v43.x の PrefabToolset）
- `CreatePrefabFromEntities` は兄弟 entity をまとめて prefab にし、シーン側はインスタンスに置き換わる（entity クラスが `<prefab>_C` になる）。子 entity（例: 能力ごとの子）も中身に入る。
  - 片側だけ確認（v43.00 エディタ）: 兄弟のルート entity（展示＋その看板）を渡し、1 スクリプト（当時の `ProgrammaticToolset`）で数十個作れた。できたインスタンスの名前は `Group_entityN` → `RenameEntity` で prefab 名に直す。中身はワールド位置を保ち、インスタンスのルートはグループの重心に置かれる（ルートの位置を決めたければ、先に空の親 entity を作って ReparentEntity で入れてから 1 つを渡す）。
- prefab の中身は、`GetPrefab` で得た rootEntity（`Default__<prefab>_C`）を `CreateEntity` の `parentEntity` に渡して編集し、`ApplyPrefabEdits` で置いたインスタンスへ反映する（Undo 不可、保存はしない）。
- `ResetPrefabInstance` は上書きを全部捨てる。**インスタンスに後から足した子 entity も削除される**。残したいものがあるときは使わない（先に `GetPrefabOverrides` で確認）。
- `BreakPrefabInstance` で entity クラスが素の entity に戻る。
- **インスタンスにだけ付けた component や値は、同期や prefab の再コンパイルのたびに消える**（実際のプロジェクトで何度も起きた）。`GetPrefabOverrides` で上書きを読み、インスタンスごとに違うべきもの（`id_component` の ID など）以外は `ApplyPrefabEdits` で prefab 本体へ入れる。
- 片側だけ確認（v43.00 エディタ）。
- 空の prefab から組む手順（片側だけ確認（v43.00 エディタ））: `CreatePrefab(folderPath, assetName)` → `GetPrefab` の `rootEntity` へ `AddComponent`（Verse component・メッシュ component）→ 子は `CreateEntity(parentEntity = rootEntity, transform = ルート相対)` → 子へ `AddComponent` と値の設定（v43.x は `SetComponentProperty`。ライトの強さ・色、メッシュの Visible / Collidable、マテリアル枠は `ObjectToolset.SetProperties` の `assetForEditor`）→ `ApplyPrefabEdits` → `AssetToolset.SaveAsset`。値は prefab 内で保持され、`CreateEntity(entityClass = <prefab>_C)` で置いたインスタンスに子と component が揃う。`ValidateAssets` も通る。新規アセットなので、レベルや既存 entity のロックに触れない。
- prefab 内の子 entity の `GetEntityTransform` は (0, 0, 0) を返す（片側だけ確認（v43.10。複数の場面で同じ現象））。実際の相対位置は `transform_component` の `LocalTransform` で読む。配置したインスタンス側で確かめるのが確実。
- prefab のインスタンスの上書き（`GetPrefabOverrides`）で、prefab のコンポーネントが外れた状態（`Removed`）になっていることがあり、prefab 側の変更が既存のインスタンスへ届かない原因になる。MCP で component を差し替えた変更が保存されないまま失われ、「イベントを送るが受け手がいない」状態（`Print` も出ない）になった例もある。送る側のログだけでなく、受け手の存在を `GetComponents` で確認する。
- 親が離れた場所に子を持つ構成では、親を動かすと離れた子（多数になることがある）まで動く（子の位置は親相対）。影響範囲を数えてから動かし、動かした子は MCP で元の位置へ戻せる。
- ルート entity を削除したときは、レベル中の全 Volume・参照欄を Python で走査して、削除済みを指す参照が残っていないか確かめる（削除済みの親を指す Volume 用の component が見つかり、その component だけ外した例）。ルート entity の削除は自身のパッケージとレベル本体の両方が dirty になるので、両方を `save_packages` し、ファイルの更新時刻と中身の grep で保存を確かめる。テストで汚した受け箱 entity は保存しない。
- **ルート entity の作成はレベル（umap）を汚さないが、削除はレベルに書く**（片側だけ確認（v43.00 エディタ））。umap が他者のチェックアウト中だと `DeleteEntity` は `Undo エンティティを削除` で取り消され、「編集できないアセット」のモーダルダイアログで MCP 全体が止まる。umap を書けない状況では、試しに置く entity は作らない（消せなくなる）。消すのは umap を書ける人か、レベルを保存せずに閉じる。

### Verse ファイルの移動・フォルダ名
- `VerseSourceEditorSubsystem.Move`（v43.x は `VerseToolset.Move`）で .verse を別フォルダへ移すと、component のクラスパスが変わる（`/<Proj>/_Verse.<旧フォルダ>-<class>` → `<新フォルダ>-<class>`）。置いてある component は古いクラスパスのまま残る（再起動後に壊れるおそれ）。移動後は `RemoveComponent` → 新しいクラスで `AddComponent` し、@editable を入れ直す。片側だけ確認（v43.00 エディタ）
- **機能を消すときは、レベルの配置を先に消してからコードを消す**。置いたままクラス（またはそのフォルダ）を消してもビルドはエラーなしで通り、置いてあった component は「entity から黙って消える」場合と「クラスパスだけ残った空の component が残る」場合があった（同じセッションで両方起きた。既定値のままか・親の下かは条件ではなかった。片側だけ確認（v43.00 エディタ））。Verse ファイル・フォルダの削除は `VerseSourceEditorSubsystem.Delete {path, bRecursive}`。v44.00 では「.verse だけを含むフォルダ」を消せる（片側だけ確認（v44.00 MCP 実行））。**.verse 以外のファイル（README.md など）があるフォルダは消せない** → README を先に消す。
- **module フォルダをディスク上（エクスプローラー・git mv）で改名しない。** エディタには古いファイルの項目が残り、エラー 3000 が出続ける。直すには、古いパスにファイルを一度作り直してから `Delete` で消す。改名は `VerseSourceEditorSubsystem.Move` で行う（上の クラスパス変更の注意も付く）。片側だけ確認（v43.00 エディタ）
- Verse のソースフォルダと、アセット（prefab など）を置くコンテンツフォルダを**同じ名前にしない**。`/<Proj>/X/*.verse` があると `X` が internal の Verse モジュールになり、`X/Prefabs` などから生成された `<Proj>.assets.verse` が「internal module にアクセスできない」（3593）でビルドが壊れる。ビルドで確認（v43.00）
- **フォルダの移動・クラス名の変更は、置いてある値の退避から始める**（片側だけ確認（v43.10 エディタ））。移動の前に、全 entity と component の値を MCP で JSON に書き出し（v43.x は `execute_tool_script` で EntityToolset。v44.00 は `DescribeWorld`（`bIncludeProperties`）か ObjectToolset）、移動後に新しいクラスで付け直して値を入れ直す。「値がバックアップと一致」「保存ファイルに旧クラス名が 0 件」を確かめてから保存する。移動の直後にエディタが外れた状態を持っていたら、「保存しない」で再起動しないと、外れた状態が保存される。
- **Verse のタグもクラスパスで保存される**（片側だけ確認（v43.10 エディタ・実機））。フォルダを移した後、置いたアクタの `VerseTagMarkup` の `internalTags` が旧パスのまま null になり、タグで 1 件も見つからなくなった。新しいパス（`/<マウント>/_Verse.<フォルダ>-<System>-<タグ名>`）をスクリプトで一括で入れ直して直った。v44.00 では `VerseTagsEditorSubsystem.FindActorsWithTags` / `AddActorTags` / `RemoveActorTags` で扱えると説明文にある（未検証）。component だけでなく、タグを付けたアクタも移動の影響範囲に入れる。
- UEFN を開いたまま、シェルの `mv` や外部の同期ツールで Verse のファイルをディスクに足す・動かすと、エディタが古いファイル一覧のままでビルドが失敗し続けた（足したモジュールが `using` で Unknown）。動かすのは `VerseSourceEditorSubsystem.Move` / `WriteFile` / `Delete` で行い、外部ツールで足したときは UEFN を再起動する（片側だけ確認（v43.10 エディタ））。

### SetEntityTransform
- 常にワールド座標。位置だけ渡すと**回転 0・スケール 1 に戻る**（Volume のスケール 7 → 1 になった）。読んだ値を全部渡す。
- 座標の検証はツールの往復だけでなく別系統（`LocalTransform` との照合、`LevelToolset.TraceWorld`）で行う。

### プロパティの読み書き（v43.x の記録。v44.00 では component の値は ObjectToolset の経路になる）
- `?concrete_subtype` や Verse クラス参照は `SetComponentProperty` に `{"refPath":"/<Proj>/_Verse...."}`。クラスパスは `ObjectToolset.SearchSubclasses` で探す。
- EntityToolset は component 直下までしか読めない。@editable のクラス型サブオブジェクト（参照ラッパー、配列要素、バインディングの中身）は `is not valid BaseComponent`。→ `ObjectToolset.GetProperties` でハッシュ名のサブオブジェクト（`<comp>.__verse_0x<hash>_<Field>`）を読む。ハッシュは保存済み `.uasset` / T3D を grep して得る。ハッシュ名は既定値から変えたフィールドにしか現れない。
- 名前の癖: `FindEntities`（v44.00 は `ListEntities`）で返る entity のオブジェクト名には一意の接尾辞が付く（`<Name>_<id>_<n>`）。名前の完全一致で探すと見つからず、親の指定が空になって**レベル直下に作ってしまう**事故が起きた。`GetComponents` の `componentName` はモジュール接頭辞付き（`<Folder>-<Sub>-<class>_0`）。数値・enum の @editable は `GetComponentProperty` で文字列として返る（`"3"`、`"\"Waiting\""`）。片側だけ確認（v43.00 エディタ）
- entity の配列 @editable（`[]entity`）に入れた entity を消すと、配列には `null` が残る（エラーなし）。手で登録する配列は配置の削除のたびに直す必要がある。片側だけ確認（v43.00 エディタ）
- `tag_component` のタグは一覧で常に空に見える → `__verse_0x5C685848_InternalTags` で読める（書けない）。
- `ObjectToolset.SetProperties` の `values` は **JSON 文字列**で渡す（v44.00 も同じ。片側だけ確認（v44.00 MCP 実行））。v43.x ではオブジェクトで渡すとエラーにならず false が返り何も変わらなかった。プロパティ名は `ListProperties` の camelCase（v44.00 の `ListProperties` は `nameFilter` で絞れ、配列は `[0..2]`、map はキーの一覧で示す。型は `GetPropertySchema`）。
- 未ロードのアセット参照は null に見える → `AssetToolset.LoadAsset` してから読む。
- Verse の component の asset 型の `@editable`（`material` など）は、`SetComponentProperty` でアセットのパス（`{"refPath": "/<P>/Art/M_X.M_X"}`）を書けて見た目にも効くが、`GetComponentProperty` で読み戻すと component の中のラッパー（クラス `VerseAssetPtr`、パスに `__verse_0x…_<項目名>` が入る）の参照が返る。比べるときはエディターの Python で `unreal.find_object(None, <ラッパーのパス>).get_editor_property('asset_for_editor')` から実体のアセットに直す（片側だけ確認（v43.00 実機））。直さずに比べると、毎回「変わった」と判定される。
- 子孫の entity が多いマップを MCP で作るとき、1 回の呼び出しは 0.01〜0.03 秒（`execute_python` の初回だけ約 1.6 秒）。数百回の呼び出しでも数秒で終わる（v43.00）。

### アクタ・デバイスの配置
- v44.00: `CreativeDeviceSubsystem.ListDeviceAssets(nameFilter)` で AssetPath を探す → `LevelToolset.AddToSceneFromAsset({assetPath: "<文字列>", name, xform: {translation, rotation, scale3D}})` → 返ったアクタに設定を書く → `ActorToolset.SetLabel` → `LevelToolset.SetActorFolder` → 読み戻し（配置は片側だけ確認（v44.00 MCP 実行））。途中で失敗したら `LevelToolset.RemoveFromScene` で消してから再試行。`ListDeviceAssets` はエディタを開いた直後は例外になるので、少し待つ（ツールの説明文より）。
- `LevelToolset.AddToSceneFromClass` は**デバイスのクラスを「excluded by the project's class filter」で拒否した**（v43.00 の実測。v44.00 の説明文も「クラスフィルタで隠れたクラスは拒否。そのクラスを出すアセットがあれば AddToSceneFromAsset で置ける」）→ デバイスはアセットから置く。一方、UEFN の禁止クラス（例 `TargetPoint`）は置けてしまい、Validation で「Disallowed reference」となって初めて分かる。目印は素の `/Script/Engine.Actor` を使う。新しいクラスを置く前に許可クラスか確認する。
- **Fortnite の小道具 BP（`*_C` クラス）は MCP では置けない**（片側だけ確認（v43.00 エディタ））。
  - `LevelToolset.AddToSceneFromClass` は小道具 BP のクラスも「excluded by the project's class filter」で拒否する。`AddToSceneFromAsset` は BP のアセットを読めない。
  - `execute_python` で置く:
    ```python
    # 断片（`x, y, z` は置きたい座標。各自で渡す）
    import unreal
    cls = unreal.load_class(None, "<小道具 BP のパス>.<名前>_C")
    sub = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
    actor = sub.spawn_actor_from_class(cls, unreal.Vector(x, y, z), unreal.Rotator(0, 0, 0))
    print(actor.get_path_name())   # 以後の MCP 呼び出しに渡す refPath
    ```
  - 小道具のクラスは `ObjectToolset.SearchSubclasses` に `baseClass: /Script/FortniteGame.BuildingProp` を渡して探す。
- デバイスの種類によっては配置のツールが例外を返しても置かれている（v43.x の `PlaceDevice`）。乗り物スポナーの旧版（V1）はアクセスエラーを返したがアクタは置かれた。V2 は問題なく置けた（片側だけ確認（v43.00 エディタ））→ 新しい版を使い、エラーのときも `RemoveFromScene` の前に置かれたか確かめる。
- 組み込みデバイスの設定は `CreativeDeviceSubsystem.SetClassicDeviceOption`（値は `ListClassicDeviceOptions` の AllowedValues から選ぶ）。テレポーターのグループと行き先グループは `Knob_TeleporterGroup` / `Knob_TargetTeleporterGroup` で設定できた（片側だけ確認（v43.00 エディタ））。
  - アセットを選ぶオプションは AllowedValues が空で返り、選べないことがある（シネマティックシーケンスデバイスの Sequence）。Python の `actor.set_editor_property("sequence", level_sequence)` なら入る（[SequencerAndAnimationPython](SequencerAndAnimationPython.md)）。
- **Verse 製デバイスの @editable は `ObjectToolset.SetProperties`（values は JSON 文字列）で書く**（片側だけ確認（v44.00 MCP 実行））。ツールの説明文より: 設定はデバイスの `Script` サブオブジェクトにあり、`GetProperties(device, ["Script"])` でそのパスを得るか、`SetProperties(device, {"Script": {...}})` でデバイス越しに書く。宣言した範囲は書き込み時に強制される。`Script` が null なら Verse が未ビルド。デバイス参照・プロップ参照の値の形が v43.x の `{"refPath": "<置いたアクタのパス>"}` のままかは未検証（v43.x の `SetDeviceProperty` では、テレポーター・小道具・乗り物スポナー・シネマティックシーケンスデバイスへの参照がこの形で通った）。
- デバイスのオプションを `ObjectToolset.SetProperties {instance, values:json}` で直接書く場合（v43.x の実測。NPC スポナーで `spawnOnEnabled` / `spawnOnTimer` / `totalSpawnLimit` / `allowInfiniteSpawn` / `enabledAtGameStart` は書けた。`spawnCharacterAtGameStart` は書けなかった）。書いたら読み戻す。組み込みデバイスは `SetClassicDeviceOption` を優先する（v44.00 の説明文: 生の書き込みは Details に Invalid と出る値を入れることがある）。
- **アクタの Verse タグは v44.00 では `VerseTagsEditorSubsystem.AddActorTags`**（最初の編集できる Verse Tag Markup に足し、無ければ作る。ツールの説明文より。未検証）。v43.10 では `ActorToolset.AddComponent` にクラスのフルパス（`/Script/VerseTags.VerseTagMarkupComponent`）を渡して付け、`internalTags` を空リスト → 全リストの順に書いた。`GameplayTagsToolset.ListTags` に Verse のタグは出ない（`VerseTagsEditorSubsystem.ListTags` を使う）。
- Scene Graph component の @editable のアセット参照（`?texture` など）も、v43.x では `SetComponentProperty` に `{"refPath": "<アセット>"}` の JSON で渡す。パスの文字列だけを渡すと拒否される（片側だけ確認（v43.00 エディタ））。
- Scene Graph component の @editable デバイス参照（`npc_spawner_device` 型）に配置済みデバイスを v43.x の `SetComponentProperty {"refPath": actorPath}` で入れると「is not valid npc_spawner_device for property」で拒否された。一方、型ごとの実測（[McpEditableTypeMatrix](McpEditableTypeMatrix.md)）では具体型デバイスは書けており、要確認（[McpCapabilityMatrix](McpCapabilityMatrix.md)）。どちらでも壊れない書き方は Verse タグで探すこと。

### アセット複製
- v42 系では `AssetTools.duplicate/move` で `EP_*` prefab を複製・改名すると Validation で `has invalid class export ... BlueprintGeneratedClass` になった。`AssetToolset` の成功は Validation 通過を保証しない（v43 以降は未検証）。
- 3D UMG は `EP_*` を作らず、`W_*` を Verse 公開して digest に出た `W_*_entity` を `CreateEntity` で直接生成する。
- 無効な生成物の削除は「`get_referencers` で参照なし確認 → entity を外す → 最後にアセット削除」。
- `/Engine/BasicShapes` はプロジェクト外なので複製できない → OBJ を生成して `StaticMeshToolset.ImportFile` で取り込み、マテリアルスロット名を揃える。OBJ の X/Y/Z は UE の X/-Y/Z になる。

### PCG の生成物（要点。正本は [PcgAndSceneGraph](PcgAndSceneGraph.md)）
- 生成されたアクタ・entity はボリュームのアウトライナーフォルダに入らない（ルートに出る）。フォルダ分けは生成のたびにやり直す。
- PCG ボリュームを消すと生成物も消える。Regenerate（`ExecuteGraphInstance` の再実行）で entity は全部新しい ID で作り直され、`AddComponent` などで手で足した component・@editable は消える（片側だけ確認（v43.00 エディタ））。

### StartSession は「保存してから起動」を自動で行う（片側だけ確認（v43.00））
- `SessionToolset.StartSession` は起動前にダーティなパッケージを**すべて**保存する（GUI の「保存して起動」と同じ）。自分が明示的に保存した覚えのないパッケージでも、エディタが「再保存が必要（リダイレクトされたアセットへの依存など）」と判定していたものは一緒に保存され、リビジョン管理上「変更あり」になる。
- 他の人がロック中のパッケージが混ざると、チェックインで衝突する。対策: StartSession の前に `lore status` で未保存の変更を確認し、起動後に差分へ増えたものは最後の本チェックインの版へ戻す（`lore reset --revision <rev> --targets <一覧ファイル>` か、エディタのリバート）。戻してから次の StartSession をするとまた保存されるので、根本的には持ち主に再保存してもらう。
- 「自動バックアップ」の個人ブランチに入った変更は `lore status` に出なくなる。本チェックインの差分は `lore revision diff <最後の本チェックインのリビジョン>` で見る。

## アンチパターン
- 親付き CreateEntity の座標をそのまま信じる。
- RenameEntity / ReparentEntity の後も古い refPath を使い続ける。
- 手で足した子があるインスタンスに ResetPrefabInstance を使う。
- 位置だけの SetEntityTransform。
- `set_properties` に dict を直接渡して戻り値を見ない。
- タグ一覧が空だから「タグ未設定」と判断する。
- 配置を残したまま component のクラスを消す（消えるか残るかが一定しない）。
- entity 名の完全一致で親を探し、見つからないまま `parentEntity` 無しで作る。
- PCG が作った entity に MCP で component を足して、それを前提にロジックを組む（Regenerate で消える）。
- module フォルダをディスク上で改名する（3000 が残る）／README の残るフォルダに `Delete`。
- `get_dirty_*_packages()` の一覧を見ずに全部 `save_packages`。
- 小道具 BP を `AddToSceneFromClass` / `AddToSceneFromAsset` で置こうとして時間を使う（Python の `spawn_actor_from_class`）。

## 関連
- [McpCapabilityMatrix](McpCapabilityMatrix.md)
- [McpEditableTypeMatrix](McpEditableTypeMatrix.md)
- [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)
- [CheckinBlockersAndValidation](CheckinBlockersAndValidation.md)
- [PcgAndSceneGraph](PcgAndSceneGraph.md)
