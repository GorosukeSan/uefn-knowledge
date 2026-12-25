# MCP の entity / アクター / アセット操作の癖

> 要約: MCPでレベルを組んでいて「位置が大きくずれた」「名前が変わった」「スケールが1に戻った」となる原因と、避け方の手順をまとめました。
> 対象: UEFN v44.00

MCPのScene Graph系ツールには、ドキュメントに載っていない暗黙の挙動があります。知らずに使うと、位置が数百mずれる、スケールが1に戻る、名前が変わる、Validationで落ちる、といったことが起きます。

このページで扱うのは、`EntityEditor.SceneGraphEditorSubsystem`（v43.xのEntityToolset / PrefabToolset）・`ObjectToolset`・`LevelToolset`・`AssetToolset`で、entityやアクターを作る・動かす・読むときの話です。CreateEntity / SetEntityTransformの手順はこのページにまとめています。座標系の対応は[02_SceneGraphDesign/CoordinatesAndBpConversion](../02_SceneGraphDesign/CoordinatesAndBpConversion.md)を見てください。

## v44.00での読み替え

このページの記録の大半はv43.xのツール名なので、v44.00では次のように読み替えます。

| v43.x | v44.00 |
|---|---|
| `ValkyrieToolset.EntityToolset.*`、`PrefabToolset.*` | `EntityEditor.SceneGraphEditorSubsystem.*`（CreateEntity / RenameEntity / ReparentEntity / SetEntityTransform / AddComponent / CreatePrefab / ApplyPrefabEditsなど、名前は同じ） |
| `EntityToolset.FindEntities` | `ListEntities`（`instanceOfPrefabFilter`・`maxResults`付き）、`DescribeWorld` |
| `EntityToolset.Get/SetComponentProperty`・`ListComponentProperties` | v44.00の一覧にありません。componentを`ObjectToolset.ListProperties / GetProperties / SetProperties`のinstanceに渡します（ツールの説明文より） |
| `DeviceToolset.PlaceDevice` | `LevelToolset.AddToSceneFromAsset` |
| `DeviceToolset.SetDeviceProperty` | `ObjectToolset.SetProperties`（Verseデバイスの設定は`Script`サブオブジェクト） |
| `DeviceToolset.*ClassicDeviceOption*`・イベントの接続 | `CreativeDeviceTools.CreativeDeviceSubsystem` |
| `VerseToolset.Move / Delete / WriteFile` | `SolarisEditor.VerseSourceEditorSubsystem.Move / Delete / WriteFile` |
| `ProgrammaticToolset.execute_tool_script` | `execute_python`の中から`call_tool`（ツールの説明文より） |
| `ObjectTools.*` / `SceneTools.*` / `AssetTools.*` / `ActorTools.*`（v42系の略記） | `EditorToolset.ObjectToolset` / `LevelToolset` / `AssetToolset` / `ActorToolset` |

v44.00のツールの説明文では、SceneGraphEditorSubsystemのツールは「ハンドル」を受け取ります。配置済みのものは`ListEntities`か`DescribeWorld`（MaxEntities 0）から、prefabは`ListPrefabs` / `GetPrefab`から得ます。

メッシュを見せるときは、素の`mesh_component`ではなく、アセット名の付いた生成componentクラスを付けます（`ListComponentClasses`で名前を検索）。`SetEntityTransform`は、transform componentがなければ足してくれます。

v44.00からは、entityやprefabの名前がVerseの識別子のルールに従います（`Door 01`や`1stDoor`は不可。新しく作るものから）。次の節の「末尾の数字が削られる」話もあるので、英字で始まる名前にしておきましょう。

また、作ったcomponentを別のentityへ`AddComponents`する、entity間で移すといった、componentの付け替えは避けてください。v44.00では`LogEntity: Error`が出るだけですが、今後は禁止されると、リリースノートで告知されています。

## CreateEntity

まず注意したいのが、**名前の末尾の数字は削られる**ことです（`Item_01`が`Item_`になります）。数字は前に置くか、末尾を文字にしてください（例`A_Item`、`01_Item`）。

表示名には`_<ランダム>_<数字>`の接尾辞が付きます（例`BK_Item_97jua076r34c3_1136222178`）。名前で探すときは、接頭辞で照合しましょう。

次に、**親を指定するとtransformは親からの相対値になります**。親の指定とワールド座標を一緒に渡すと、親のTransformが加算されてしまいます。ツールの説明に「ワールド」とあっても親からの相対値になるので、親の下に作るときは、作ったあとに`SetEntityTransform`で置き直します。

手順を決めておくなら、作成 → `SetEntityTransform`でワールド値（回転・スケール込み）を入れ直す → `GetEntityTransform`で読み戻す、という流れです。内容が空のエラーが返っても作られていることがあるので、作り直す前に存在を確認してください。

改名と親の付け替えは、`RenameEntity` / `ReparentEntity`でできます。**どちらもentityのオブジェクトパスが変わる**ので、そのあとは戻り値のrefPathを使ってください。`ReparentEntity`はワールドtransformを保ってくれます。なお、アウトライナーのフォルダ移動はできません。

親を動かすと子も一緒に動きます。子の位置を変えたくないときは、先に座標を記録しておいて、親の移動後に戻しましょう。床の区切りのような薄い板がちらつくのは面が重なって起きる現象（z-fighting）なので、3cmほど持ち上げて厚くします。

## entityパッケージの保存

entityは、`AssetToolset.SaveAsset` / `IsDirty`でも`LevelToolset.SaveActor`でも「Asset does not exist」となって見つかりません。v43.00では、`execute_python`で保存します。

```python
import unreal
dirty = unreal.EditorLoadingAndSavingUtils.get_dirty_content_packages() + unreal.EditorLoadingAndSavingUtils.get_dirty_map_packages()
print([p.get_name() for p in dirty])
unreal.EditorLoadingAndSavingUtils.save_packages(dirty, True)
```

先に一覧を出して、**自分の変えたものだけ**だと確かめてから保存してください。このコードは続けて保存まで進むので、まず`print`の行までを実行します。他の人がロックしているパッケージを巻き込まないためです。子entityは、親entityのパッケージの中に保存されます。

## prefab

v44.00ではSceneGraphEditorSubsystemですが、この節の記録はv43.xのPrefabToolsetのものです。

`CreatePrefabFromEntities`は、兄弟のentityをまとめてprefabにして、シーン側はインスタンスに置き換わります（entityクラスが`<prefab>_C`になります）。能力ごとに分けた子entityなども、中身に入ります。

展示とその看板のような兄弟のルートentityを渡せば、1つのスクリプト（当時の`ProgrammaticToolset`）で数十個をまとめて作れました。できたインスタンスの名前は`Group_entityN`なので、`RenameEntity`でprefab名に直します。

中身はワールド位置を保ち、インスタンスのルートはグループの重心に置かれます。ルートの位置を自分で決めたい場合は、先に空の親entityを作ってReparentEntityで入れてから、その1つを渡してください。

prefabの中身を編集するときは、`GetPrefab`で得たrootEntity（`Default__<prefab>_C`）を、`CreateEntity`の`parentEntity`に渡します。置いたインスタンスへの反映は`ApplyPrefabEdits`です（Undoできず、保存もしません）。

### インスタンスの上書きに注意

`ResetPrefabInstance`は上書きを全部捨てるので、**インスタンスにあとから足した子entityも削除されます**。残したいものがあるときは使わず、先に`GetPrefabOverrides`で確認しましょう。`BreakPrefabInstance`すると、entityクラスは素のentityに戻ります。

**インスタンスにだけ付けたcomponentや値は、同期やprefabの再コンパイルのたびに消えます**。`GetPrefabOverrides`で上書きを読んで、`id_component`のIDのようにインスタンスごとに違う値が要るもの以外は、`ApplyPrefabEdits`でprefab本体へ入れてください。

逆に、インスタンス側の上書きで、prefabのcomponentが外れた状態（`Removed`）になっていることもあります。こうなると、prefab側の変更が既存のインスタンスへ届きません。

MCPでcomponentを差し替えた変更が保存されないまま失われると、「イベントを送るが受け取る側が無い」状態になって、`Print`も出ません。送る側のログだけでなく、`GetComponents`で受け取るcomponentがあるかも確認しましょう。

### 空のprefabから組む

1. `CreatePrefab(folderPath, assetName)`で作ります。
2. `GetPrefab`の`rootEntity`へ`AddComponent`します（Verse component・メッシュcomponent）。
3. 子は`CreateEntity(parentEntity = rootEntity, transform = ルートからの相対値)`で作ります。
4. 子へ`AddComponent`して値を設定します（v43.xは`SetComponentProperty`。ライトの強さ・色、メッシュのVisible / Collidable、マテリアルスロットは`ObjectToolset.SetProperties`の`assetForEditor`）。
5. `ApplyPrefabEdits` → `AssetToolset.SaveAsset`で反映して保存します。

値はprefabの中で保持されるので、`CreateEntity(entityClass = <prefab>_C)`で置いたインスタンスには子とcomponentが揃います。`ValidateAssets`も通ります。新規アセットなので、レベルや既存entityのロックには触れずに済みます。

### 位置と影響範囲

prefab内の子entityは、`GetEntityTransform`が(0, 0, 0)を返します。実際の相対位置は`transform_component`の`LocalTransform`で読んでください。配置したインスタンス側で確かめるのが確実です。

子の位置は親からの相対値なので、離れた場所に子を持つ親を動かすと、離れた子（多数になることがあります）まで動いてしまいます。影響する数を数えてから動かしてください。動かした子はMCPで元の位置へ戻せます。

### ルートentityを削除するとき

削除したあとは、レベル中の全Volumeと参照欄をPythonで走査して、削除済みを指す参照が残っていないか確かめてください。Volume用のcomponentなどが、削除済みの親を指したまま残ることがあります。

ルートentityを削除すると、自身のパッケージとレベル本体の両方が「未保存の変更あり」になります。両方を`save_packages`して、ファイルの更新時刻と中身のgrepで保存を確かめましょう。MCPから命令を受け取るためのentity（[受信箱](McpInboxForRunningSession.md)）の値をテストで変えた場合、そのentityは保存しません。

**ルートentityを作ってもレベル（umap）は変更されませんが、削除するとレベルも変更されます**。umapを他の人がチェックアウトしていると、`DeleteEntity`は`Undo エンティティを削除`で取り消され、「編集できないアセット」のモーダルダイアログでMCP全体が止まります。

そのため、umapを書けない状況では、試しに置くentityは作らないでください。消せなくなります。消すのはumapを書ける人に任せるか、レベルを保存せずに閉じます。

## Verseファイルの移動・フォルダ名

`VerseSourceEditorSubsystem.Move`（v43.xは`VerseToolset.Move`）で.verseを別のフォルダへ移すと、componentのクラスパスが変わります（`/<Proj>/_Verse.<旧フォルダ>-<class>` → `<新フォルダ>-<class>`）。

置いてあるcomponentは古いクラスパスのまま残ります。移動したら`RemoveComponent` → 新しいクラスで`AddComponent`して、`@editable`を入れ直してください。

**機能を消すときは、レベルの配置を先に消してから、コードを消してください**。置いたままクラス（やそのフォルダ）を消しても、ビルドはエラーなしで通ります。置いてあったcomponentは、entityからエラーも出ずに消える場合と、クラスパスだけの空のcomponentが残る場合がありました。どちらも同じセッションで起きていて、デフォルト値のままか、親の下かは条件ではありませんでした。

Verseのファイルやフォルダの削除は`VerseSourceEditorSubsystem.Delete {path, bRecursive}`で、v44.00では「.verseだけを含むフォルダ」を消せます。**.verse以外のファイル（README.mdなど）があるフォルダは消せない**ので、READMEを先に消しましょう。

**moduleフォルダは、ディスク上（エクスプローラーやgit mv）で改名しないでください**。エディタに古いファイルの項目が残って、エラー3000が出続けます。直すには、古いパスにファイルを一度作り直してから`Delete`で消します。改名は`VerseSourceEditorSubsystem.Move`で行ってください（上のクラスパス変更の注意も付きます）。

また、Verseのソースフォルダと、prefabなどのアセットを置くコンテンツフォルダは**同じ名前にしないでください**。`/<Proj>/X/*.verse`があると、`X`がinternalのVerseモジュールになります。すると`X/Prefabs`などから生成された`<Proj>.assets.verse`が「internal moduleにアクセスできない」（3593）となって、ビルドが壊れます。

### 移す前に値をバックアップする

**フォルダの移動やクラス名の変更は、置いてある値のバックアップから始めてください**。移動の前に、全entityとcomponentの値をMCPでJSONに書き出します（v43.xは`execute_tool_script`でEntityToolset。v44.00は`DescribeWorld`（`bIncludeProperties`）かObjectToolset）。

移動後は新しいクラスで付け直して、値を入れ直します。「値がバックアップと一致」「保存ファイルに旧クラス名が0件」を確かめてから保存してください。移動の直後にエディタがcomponentの外れた状態を持っていた場合は、「保存しない」で再起動しないと、その状態が保存されてしまいます。

**Verseのタグもクラスパスで保存されます**。フォルダを移すと、置いたアクターの`VerseTagMarkup`の`internalTags`が旧パスのままnullになって、タグで1件も見つからなくなります（v43.10）。新しいパス（`/<マウント>/_Verse.<フォルダ>-<System>-<タグ名>`）をスクリプトで一括で入れ直すと直ります。

v44.00のツールの説明文では、`VerseTagsEditorSubsystem.FindActorsWithTags` / `AddActorTags` / `RemoveActorTags`で扱えます。componentだけでなく、タグを付けたアクターも移動の影響範囲に入れておきましょう。

UEFNを開いたまま、シェルの`mv`や外部の同期ツールでVerseのファイルを足したり動かしたりすると、エディタが古いファイル一覧のままでビルドが失敗し続けます（足したモジュールが`using`でUnknownになります。v43.10）。動かすときは`VerseSourceEditorSubsystem.Move` / `WriteFile` / `Delete`を使い、外部ツールで足した場合はUEFNを再起動してください。

## SetEntityTransform

SetEntityTransformは常にワールド座標です。位置だけを渡すと**回転は0、スケールは1に戻ります**。たとえば、Volumeのスケールが7なら1になります。読んだ値は全部渡してください。

座標の検証は、ツールで書いて読み戻すだけでなく、`LocalTransform`との照合や`LevelToolset.TraceWorld`のような別の方法でも行いましょう。

## プロパティの読み書き

この節はv43.xの記録です。v44.00では、componentの値はObjectToolsetで読み書きします。

`?concrete_subtype`やVerseのクラス参照は、`SetComponentProperty`に`{"refPath":"/<Proj>/_Verse...."}`を渡します。クラスパスは`ObjectToolset.SearchSubclasses`で探せます。

EntityToolsetはcomponent直下までしか読めません。参照ラッパー、配列の要素、バインディングの中身のようなサブオブジェクトは`is not valid BaseComponent`になります。

この場合は、`ObjectToolset.GetProperties`でハッシュ名のサブオブジェクト（`<comp>.__verse_0x<hash>_<Field>`）を読んでください。ハッシュは保存済みの`.uasset` / T3Dをgrepして調べます。ハッシュ名は、デフォルト値から変えたフィールドにしか現れません。

`ObjectToolset.SetProperties`の`values`は**JSON文字列**で渡してください（v44.00も同じです）。v43.xではオブジェクトで渡すと、エラーにならずfalseが返って何も変わりませんでした。

プロパティ名は`ListProperties`のcamelCaseです。v44.00の`ListProperties`は`nameFilter`で絞れて、配列は`[0..2]`、mapはキーの一覧で示します。型は`GetPropertySchema`で調べます。

### 名前と配列の落とし穴

`FindEntities`（v44.00は`ListEntities`）で返るentityのオブジェクト名には、`<Name>_<id>_<n>`のような一意の接尾辞が付きます。完全一致で探すと見つからず、親の指定が空になると**レベル直下に作ってしまいます**。

`GetComponents`の`componentName`には、モジュールの接頭辞が付きます（`<Folder>-<Sub>-<class>_0`）。数値やenumの`@editable`は、`GetComponentProperty`だと文字列で返ります（`"3"`、`"\"Waiting\""`）。

`[]entity`のようなentityの配列に入れたentityを消すと、エラーは出ずに、配列に`null`が残ります。手で登録する配列は、配置を削除するたびに直す必要があります。

`tag_component`のタグは一覧だといつも空に見えます。`__verse_0x5C685848_InternalTags`で読めますが、書けません。

### アセット参照を読むとき

未ロードのアセット参照はnullに見えるので、`AssetToolset.LoadAsset`してから読みましょう。

`material`のようなasset型の`@editable`は、`SetComponentProperty`でアセットのパス（`{"refPath": "/<P>/Art/M_X.M_X"}`）を書けて、見た目にも効きます。ところが`GetComponentProperty`で読み戻すと、component内のラッパー（クラス`VerseAssetPtr`、パスに`__verse_0x…_<項目名>`が入る）の参照が返ります。

比べるときは、エディタのPythonで`unreal.find_object(None, <ラッパーのパス>).get_editor_property('asset_for_editor')`を使って、実体のアセットに直してください。直さずに比べると、毎回「変わった」と判定されます。

なお、子孫のentityが多いマップをMCPで作っても、1回の呼び出しは0.01〜0.03秒です（`execute_python`の初回だけ約1.6秒）。数百回呼んでも数秒で終わります（v43.00）。

## アクター・デバイスの配置

v44.00では、次の順で置きます。

1. `CreativeDeviceSubsystem.ListDeviceAssets(nameFilter)`でAssetPathを探します。
2. `LevelToolset.AddToSceneFromAsset({assetPath: "<文字列>", name, xform: {translation, rotation, scale3D}})`で置きます。
3. 返ったアクターに設定を書きます。
4. `ActorToolset.SetLabel` → `LevelToolset.SetActorFolder` → 読み戻し、と仕上げます。

途中で失敗した場合は、`LevelToolset.RemoveFromScene`で消してから再試行しましょう。`ListDeviceAssets`はエディタを開いた直後だと例外になるので、少し待ってください（ツールの説明文より）。

デバイスをアセットから置くのは、`LevelToolset.AddToSceneFromClass`が**デバイスのクラスを「excluded by the project's class filter」で拒否した**ためです（v43.00の実測）。説明文にも、隠れたクラスは拒否され、そのクラスを出すアセットがあればAddToSceneFromAssetで置ける、とあります。

逆に、UEFNの禁止クラス（例`TargetPoint`）は置けてしまい、Validationで「Disallowed reference」となって初めて気付きます。目印には素の`/Script/Engine.Actor`を使い、新しいクラスを置く前には許可クラスかを見てください。

### 小道具を置く

- **Fortniteの小道具BP（`*_C`クラス）はMCPのツールでは置けません**。`AddToSceneFromClass`はクラスフィルタで拒否し、`AddToSceneFromAsset`はBPのアセットを読めません。そのため、`execute_python`で置きます。

    ```python
    # `x, y, z` は置きたい座標。各自で渡す
    import unreal
    cls = unreal.load_class(None, "<小道具 BP のパス>.<名前>_C")
    sub = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
    actor = sub.spawn_actor_from_class(cls, unreal.Vector(x, y, z), unreal.Rotator(0, 0, 0))
    print(actor.get_path_name())   # 以後の MCP 呼び出しに渡す refPath
    ```

小道具のクラスは、`ObjectToolset.SearchSubclasses`に`baseClass: /Script/FortniteGame.BuildingProp`を渡して探します。

### デバイスの設定

デバイスの種類によっては、配置のツールが例外を返しても置かれていることがあります（v43.xの`PlaceDevice`）。乗り物スポナーの古いバージョン（V1）はアクセスエラーを返しましたが、アクターは置かれていました。V2は問題なく置けたのでV2を使い、エラーのときも`RemoveFromScene`の前に、置かれたかを確かめましょう。

組み込みデバイスの設定は`CreativeDeviceSubsystem.SetClassicDeviceOption`を使います（値は`ListClassicDeviceOptions`のAllowedValuesから選びます）。テレポーターのグループと行き先グループは、`Knob_TeleporterGroup` / `Knob_TargetTeleporterGroup`で設定できました。

アセットを選ぶオプションは、AllowedValuesが空で返って選べないことがあります（シネマティックシーケンスデバイスのSequence）。その場合も、Pythonの`actor.set_editor_property("sequence", level_sequence)`なら入ります（[PythonでSequencerとアニメーションを扱うときの制約と手順](SequencerAndAnimationPython.md)）。

**Verse製デバイスの`@editable`は、`ObjectToolset.SetProperties`で書きます**（valuesはJSON文字列）。設定はデバイスの`Script`サブオブジェクトにあるので、`GetProperties(device, ["Script"])`でパスを得るか、`SetProperties(device, {"Script": {...}})`でデバイス越しに書きます。

`@editable`に宣言した値の範囲は、書き込むときにも適用されます。`Script`がnullなら、Verseがまだビルドされていません（ここまではツールの説明文より）。v43.xの`SetDeviceProperty`では、テレポーター・小道具・乗り物スポナー・シネマティックシーケンスデバイスへの参照が`{"refPath": "<置いたアクターのパス>"}`の形で通りました。

デバイスのオプションは`ObjectToolset.SetProperties {instance, values:json}`で直接書くこともできます。v43.xの実測では、NPCスポナーで`spawnOnEnabled` / `spawnOnTimer` / `totalSpawnLimit` / `allowInfiniteSpawn` / `enabledAtGameStart`は書けて、`spawnCharacterAtGameStart`は書けませんでした。

書いたら読み戻してください。v44.00の説明文によると、`SetProperties`で直接書くと、DetailsにInvalidと出る値も入ってしまうことがあります。組み込みデバイスは`SetClassicDeviceOption`を優先しましょう。

### タグとデバイス参照

アクターのVerseタグは、v44.00では`VerseTagsEditorSubsystem.AddActorTags`を使います。アクターに付いている編集可能なVerse Tag Markupのうち、最初のものにタグを足します。1つも無ければ作ります（ツールの説明文より）。

v43.10では、`ActorToolset.AddComponent`にクラスのフルパス（`/Script/VerseTags.VerseTagMarkupComponent`）を渡して付け、`internalTags`を空リスト → 全リストの順に書きました。`GameplayTagsToolset.ListTags`にVerseのタグは出ないので、`VerseTagsEditorSubsystem.ListTags`を使います。

Scene Graph componentの`?texture`のようなアセット参照も、v43.xでは`SetComponentProperty`に`{"refPath": "<アセット>"}`のJSONで渡します。パスの文字列だけだと拒否されます。

`npc_spawner_device`型の`@editable`に、配置済みデバイスをv43.xの`SetComponentProperty {"refPath": actorPath}`で入れたら、「is not valid npc_spawner_device for property」で拒否されることがあります。一方、型ごとの実測（[@editableの型ごとのMCP書き込み可否](McpEditableTypeMatrix.md)）では、具体的なデバイス型の欄に書けています（[MCPでできること / できないこと](McpCapabilityMatrix.md)）。拒否されたときは、Verseタグで探す書き方にします。

## アセット複製

v42系では、`AssetTools.duplicate/move`で`EP_*`のprefabを複製・改名すると、Validationで`has invalid class export ... BlueprintGeneratedClass`になりました。`AssetToolset`が成功しても、Validationを通る保証はありません。

3D UMGは`EP_*`を作らず、`W_*`をVerse公開して、digestに出た`W_*_entity`を`CreateEntity`で直接生成します。無効な生成物を削除するときは、`get_referencers`で参照がないのを確認 → entityを外す → 最後にアセットを削除、の順です。

`/Engine/BasicShapes`はプロジェクトの外なので複製できません。OBJを生成して`StaticMeshToolset.ImportFile`で取り込み、マテリアルスロット名を揃えてあげましょう。OBJのX/Y/ZはUEのX/-Y/Zになります。

## PCGの生成物

詳しくは[PCGとScene Graph](PcgAndSceneGraph.md)にあるので、ここでは要点だけです。

生成されたアクターやentityは、ボリュームのアウトライナーフォルダに入らず、ルートに出ます。フォルダ分けは生成のたびにやり直します。

PCGボリュームを消すと生成物も消えます。Regenerate（`ExecuteGraphInstance`の再実行）するとentityは全部新しいIDで作り直されて、`AddComponent`などで手で足したcomponentや`@editable`は消えてしまいます。

## StartSessionは保存してから起動する

v43.00の`SessionToolset.StartSession`は、起動前に未保存の変更があるパッケージを**すべて**保存します（GUIの「保存して起動」と同じです）。自分で保存した覚えがなくても、エディタが再保存が必要（リダイレクトされたアセットへの依存など）と判定していたものは一緒に保存されて、リビジョン管理上「変更あり」になります。

他の人がロックしているパッケージが混ざると、チェックインで衝突します。StartSessionの前に`lore status`で未保存の変更を確認して、起動後に増えた差分は、最後の本チェックインの状態へ戻しましょう（`lore reset --revision <rev> --targets <一覧ファイル>`か、エディタのリバート）。

ただ、戻してから次のStartSessionをすると、また保存されます。根本的には、持ち主に再保存してもらうのが良いです。ちなみに、「自動バックアップ」の個人ブランチに入った変更は`lore status`に出なくなるので、本チェックインの差分は`lore revision diff <最後の本チェックインのリビジョン>`で見てください。

## やりがちな失敗

- 親を指定したCreateEntityの座標をそのまま信じる。
- RenameEntity / ReparentEntityのあとも古いrefPathを使い続ける。
- 手で足した子があるインスタンスに`ResetPrefabInstance`を使う。
- 位置だけを渡して`SetEntityTransform`する。
- `set_properties`にdictを直接渡して、戻り値を見ない。
- タグ一覧が空だから「タグ未設定」と判断する。
- 配置を残したままcomponentのクラスを消す（消えるか残るかが一定しません）。
- entity名の完全一致で親を探し、見つからないまま`parentEntity`無しで作る。
- PCGが作ったentityにMCPでcomponentを足して、それを前提にロジックを組む（Regenerateで消えます）。
- moduleフォルダをディスク上で改名する（3000が残ります）。
- READMEが残っているフォルダに`Delete`をかける（消せません）。
- `get_dirty_*_packages()`の一覧を見ずに、全部`save_packages`する。
- 小道具BPを`AddToSceneFromClass` / `AddToSceneFromAsset`で置こうとして時間を使う（Pythonの`spawn_actor_from_class`を使います）。

## 関連
- [MCPでできること / できないこと](McpCapabilityMatrix.md)
- [@editableの型ごとのMCP書き込み可否](McpEditableTypeMatrix.md)
- [UEFN MCPを安全に使うためのルール](McpConnectionAndCallSafety.md)
- [チェックインが止まる原因](CheckinBlockersAndValidation.md)
- [PCGとScene Graph](PcgAndSceneGraph.md)
