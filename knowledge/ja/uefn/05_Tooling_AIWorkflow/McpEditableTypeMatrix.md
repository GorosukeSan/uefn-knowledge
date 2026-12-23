# @editable の型ごとの MCP 書き込み可否（v43.00 実測）

> 要約: MCPで`@editable`に値を入れたのに「エラーは出ないのに反映されていない」とならないように、型ごとに書けるかどうかと値の渡し方をまとめました。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（検証用 component に 37 フィールドを並べ、`SetComponentProperty` → `GetComponentProperty`、必要に応じてラッパーを `ObjectToolset.GetProperties` で読み戻した。5・6 は v43.10 のエディタ）

自動で値を入れるcomponentを作るなら、型を決める前にここを見ておくのがオススメです。調べた型は、マテリアル・メッシュ・テクスチャ・Niagara・entity・component・デバイス・クラス参照・入れ子クラス・配列です。設計の考え方は[McpFriendlyEditableDesign](McpFriendlyEditableDesign.md)にまとめています。

v42系では、未設定のアセット参照やデバイス参照はMCPから作れず、人がエディタで設定する必要がありました。v43.00で挙動が変わったので、型ごとに測り直しています。

注意したいのは、`SetComponentProperty`は書けなかったときもエラーを返さない場合があることです（入れ子クラス）。読み戻さないと失敗に気付けません。また、v44.00では`SetComponentProperty`が一覧にありません。型ごとの結果は`ObjectToolset`経由で確かめ直してください（[McpCapabilityMatrix](McpCapabilityMatrix.md)）。

### 1. 書き込み方（共通）

書き込むときは`EntityToolset.SetComponentProperty {component, propertyName: <Verse 名>, value: <JSON 文字列>}`を使います。アセット・entity・component・アクタ・クラスのような参照型は、`value`に`{"refPath": "<パス>"}`をJSON化して渡します。

読み戻しは`GetComponentProperty`です。アセット型とデバイス型は、ラッパーのサブオブジェクトのrefPathが返ってきます。そのオブジェクトを`ObjectToolset.GetProperties`で読みます（アセットは`assetForEditor`、デバイスは`savedActor`です）。

ラッパーの名前は、既定値のあるアセット型だと`__verse_0x…`、`?texture`のようなoptionのアセット型だと`<component>.Assets_<型>_0`です。差分を取る道具を作るときは、両方の形を実体のパスに直してから比べてください。直さないと、毎回「違う」と判定されてしまいます。

### 2. 結果一覧

○は`SetComponentProperty`で書けて読み戻しも一致、△は別の手段なら書ける、×は書けない、です。

| 型 | 宣言例 | 可否 | 値・注意 |
|---|---|---|---|
| logic / int / float / string | `@editable P:int = 0` | ○ | `true` / `42` / `1.5` / `"text"` |
| enum | `@editable P:my_enum = my_enum.A` | ○ | `"B"`（値名の文字列） |
| color | `@editable P:color = color{}` | ○ | `{"r":1,"g":0.5,"b":0.25}`（小文字キー） |
| vector3（/Verse.org/SpatialMath） | `@editable P:vector3 = vector3{}` | ○ | `{"forward":10,"left":20,"up":30}`（LUFのキー） |
| rotation | `@editable P:rotation = rotation{}` | ○ | `{"quaternion":{"x":0,"y":0,"z":0.7071,"w":0.7071}}` |
| transform | `@editable P:transform = transform{}` | ○ | `{"translation":{...},"rotation":{"quaternion":{...}},"scale":{...}}` |
| 汎用アセット（未設定・非option） | `@editable P<public>:material`（mesh / texture / particle_systemも同じ） | ○ | `{"refPath":"/<Proj>/.../M_X.M_X"}`。ラッパー`Assets_<型>_0`が自動で作られ、`assetForEditor`に入ります |
| 汎用アセット（option） | `@editable P:?material = false` | ○ | 同上 |
| 生成マテリアル型（option / 未設定） | `@editable P:?M_X = false` | ○ | `{"refPath": <M_X のアセット>}` |
| 生成マテリアル型（既定値つき） | `@editable P:M_X = M_X{}` | △ | 値はサブオブジェクト`__verse_0x<hash>_<Field>`。`Color`や`Intensity`などのパラメータは`ObjectToolset.SetProperties`でインスタンスごとに書けます |
| entity | `@editable P:?entity = false` | ○ | entityのrefPath |
| entityの配列 | `@editable P:[]entity = array{}` | ○ | `[{"refPath":...}]` |
| 組み込みcomponent | `@editable P:?mesh_component = false`（particle_system_componentも同じ） | ○ | 付いているcomponentのrefPath（サブクラスも入ります） |
| 生成Niagara component型 | `@editable P:?NS_X = false` | ○ | NS_X componentのrefPath |
| subtype(component) | `@editable P:subtype(component) = component` | ○ | `{"refPath":"/<Proj>/_Verse.<Module>-<class>"}`（ListComponentClassesのclassPath） |
| concrete_subtype(entity) | `@editable P:concrete_subtype(entity) = entity` | ○ | entityクラスのclassPath |
| 具体型デバイス（非option） | `@editable P:audio_player_device = audio_player_device{}` | ○ | 配置済みデバイスのrefPath。ラッパーの`savedActor`に入ります。一度もエディタで設定していないフィールドでも書けます |
| 具体型デバイス（option） | `@editable P:?audio_player_device = false` | ○ | 同上。ラッパー`<型>_0`が作られます |
| 抽象型デバイス（option） | `@editable P:?creative_device_base = false` | × | 「abstract type … holds no instance」になります。具体型にしましょう |
| 入れ子の設定クラス | `@editable P:my_settings = my_settings{}` | △ | `SetComponentProperty`にdictを渡しても**エラーなしで変化しません**。`GetComponentProperty`で得たサブオブジェクトに`ObjectToolset.SetProperties {"Speed":4.0}`なら書けます |
| アセットの配列 | `@editable P:[]material = array{}`（[]textureも同じ） | × | refPathの配列は「not valid Assets_<型>」。`[{"assetForEditor":...}]`は要素がnull |
| デバイスの配列 | `@editable P:[]audio_player_device = array{}` | × | 「not valid audio_player_device」 |
| Verseクラスインスタンスの配列 | `@editable P:[]my_settings = array{}` | × | 要素がnull |

### 3. コンパイル時の制約

`RMaterial:material`のような初期値なしの`@editable`には、`<public>`が必要です。コンストラクタより公開範囲が狭いと作れないためで、付けないとエラー3593になります。

componentは`<concrete>`にできません。基底の`Entity`メンバーに初期値がないので、エラー3519になります。そのため`concrete_subtype(component)`の`@editable`には既定値を置けません。`subtype(component)`か`concrete_subtype(entity)`を使いましょう。

`creative_device_base`は抽象クラスなので、既定値に`creative_device_base{}`は書けません（エラー3571）。

ちなみに、マテリアルを作るとVerse側にマテリアルと同じ名前の`material`サブクラスが生成され、パラメータが`@editable var`になります。Niagaraの場合は、`particle_system_component`のサブクラス`NS_X`と、`NS_X_asset:particle_system`の2つが生成されます。

### 4. まだ確かめていないこと

次の3つは、v43.10の時点でまだ確認していません。

- 書いた値が保存・再読込のあとも残るか。レベルの保存が必要になるので実施していません（6の`creative_prop_asset`は保存されませんでした）。
- 実行時（セッション）にVerseから読んだ値が一致するか。
- sound_wave。AssetToolsetのクラスフィルタで、SoundWaveの検索も拒否されました。animation_sequenceは5で確認しています。

### 5. デバイス参照やアニメーションを書くとき

`ObjectToolset.SetProperties`でデバイス参照を書くときは、欄に直接アクタのパスを入れると「is not valid <デバイス型> for property '__verse_0x…_<Field>'」で失敗します。欄の値はラッパーのオブジェクトで、実体はその中の`savedActor`だからです。

`{"<field>.savedActor": "<アクタのパス>"}`のようなドット付きキーで書くか、ラッパーのrefPathを`instance`にして`savedActor`を書いてください。読み戻すときも、ラッパーの`savedActor`を読みます。`ObjectToolset`の引数名は`object`ではなく、`instance`・`values`（JSON文字列）・`properties`です。

```python
# 断片
# call(toolset, tool, args) は MCP のツールを呼ぶ自作ヘルパー
import json
vals = {f"counter{90 + i}.savedActor": path for i, path in enumerate(device_paths)}
call("EditorToolset.ObjectToolset", "SetProperties", {"instance": comp, "values": json.dumps(vals)})
w = call("EditorToolset.ObjectToolset", "GetProperties", {"instance": comp, "properties": ["counter90"]})
call("EditorToolset.ObjectToolset", "GetProperties", {"instance": w["counter90"], "properties": ["savedActor"]})
```

`animation_sequence`の欄には、`/<Proj>/<Folder>/AS_X.AS_X`のようなアセットの素のパスを、`SetComponentProperty`で渡します。Verseが生成する入れ物（`/<Proj>/_Verse/Assets.Default__<Folder>:__verse_0x…_AS_X`）を渡すと、「is the holder … keeps its reference in, not something it can point at」と拒否されます。通れば、componentの中に`Assets_animation_sequence_0`の入れ物が作られます。

`RenameEntity`したあとは、entityとcomponentのパスが変わります。古い参照で呼ぶと「is not valid BaseComponent」になるので、名前を変えたら参照を取り直しましょう。

NPCの定義の中のVerseのbehavior（キャラクターの修飾子の下）は、`EntityToolset`の`Component`引数に渡せず、「not valid BaseComponent」になります。プレハブの中は、`<pkg>.Default__<Name>_C:...`のrefPathで読めます。

### 6. `creative_prop_asset`は書いても保存されない

`@editable P:creative_prop_asset = DefaultCreativePropAsset`の欄は注意が必要です。`SetComponentProperty`や`ObjectToolset`（ラッパー`Devices_creative_prop_asset`の`assetForEditor`にprop BPの`_C`）、Pythonで書くと、エディタ上では読み戻せます。ところが保存したファイルには入らず、読み込み直すと既定のピンクの箱に戻ってしまいます。

BPを直接渡すと型が合わず、既定オブジェクトは「asset reference policy」で拒否されます。8通り以上を試してすべて失敗し、保存されたのは詳細パネルで入れたものだけでした。Prefabの中の同じ欄も同じです。

保存されたかどうかは、読み戻しでは判断できません。保存ファイル（.umapや外部アクタの.uasset）のバイナリに、`<BP名>_C`があるかで確かめてください。

一方で、レベルに置いた`creative_prop`への参照（`@editable P:creative_prop`）は、デバイスと同じ`savedActor`のラッパーです。アクタのパスを渡せば、試した範囲ではすべて保存・再読込のあとも残りました。使い分けと運用は[04_Gameplay_Platform/CreativePropAssetsAndSpawn](../04_Gameplay_Platform/CreativePropAssetsAndSpawn.md)の1を見てください。

## やりがちな失敗

`SetComponentProperty`がエラーを返さなかっただけで「書けた」と判断しないようにしましょう。入れ子クラスは黙って無視されます。

アセットやデバイスを配列の`@editable`にすると、MCPでは1要素も入りません。個別のフィールドを並べるか、entityの配列にします。また、`?creative_device_base`のような抽象型の`@editable`は、自動で値を入れる対象にしないでください。

## 確認したこと
- 片側だけ確認（v43.00のエディタ）: 結果一覧の型ごとの可否と、差分を取るときのラッパーの形の違い。
- ビルドで確認（v43.00）: コンパイル時の制約（エラー3593・3519・3571）。
- 片側だけ確認（v43.10のエディタ）: 5のデバイス参照・`animation_sequence`などと、6の`creative_prop_asset`。
- 未検証: 4に挙げた3つ（保存・再読込、実行時の値、sound_wave）。

## 関連
- [McpFriendlyEditableDesign](McpFriendlyEditableDesign.md)
- [McpCapabilityMatrix](McpCapabilityMatrix.md)
- [04_Gameplay_Platform/CreativePropAssetsAndSpawn](../04_Gameplay_Platform/CreativePropAssetsAndSpawn.md)
