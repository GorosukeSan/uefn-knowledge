# @editable の型ごとの MCP 書き込み可否（v43.00 実測）

> 要約: Verse component の @editable を型ごとに MCP（EntityToolset / ObjectToolset）で書き込み、読み戻した結果の一覧（正本）。マテリアル・メッシュ・テクスチャ・Niagara・entity・component・デバイス・クラス参照・入れ子クラス・配列を含む。自動投入する component の型を決める前に見る。設計の指針は [McpFriendlyEditableDesign](McpFriendlyEditableDesign.md)。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（検証用 component に 37 フィールドを並べ、`SetComponentProperty` → `GetComponentProperty`、必要に応じてラッパーを `ObjectToolset.GetProperties` で読み戻した。5・6 は v43.10 のエディタ）

## 問題 / 背景
- v44.00 では `SetComponentProperty` が一覧に無い。型ごとの結果は `ObjectToolset` 経由で確かめ直す（[McpCapabilityMatrix](McpCapabilityMatrix.md)）。
- v42 系では、未設定のアセット参照やデバイス参照は MCP から作れず、人のエディタ作業が必要だった。v43.00 で挙動が変わったため、型ごとに測り直した。
- `SetComponentProperty` は、書けなかった場合にもエラーを返さないことがある（入れ子クラス）。読み戻さないと失敗に気付かない。

## 解決策

### 1. 書き込み方（共通）
- `EntityToolset.SetComponentProperty {component, propertyName: <Verse 名>, value: <JSON 文字列>}`。
- 参照型（アセット・entity・component・アクタ・クラス）は `value` に `{"refPath": "<パス>"}` を JSON 化して渡す。
- 読み戻しは `GetComponentProperty`。アセット型・デバイス型はラッパーのサブオブジェクトの refPath が返るので、そのオブジェクトを `ObjectToolset.GetProperties` で読む（アセットは `assetForEditor`、デバイスは `savedActor`）。ラッパーの名前は、既定値のあるアセット型だと `__verse_0x…`、option のアセット型（`?texture` など）だと `<component>.Assets_<型>_0`。差分を取る道具は両方の形を実体のパスに直してから比べる（直さないと毎回「違う」になる。片側だけ確認（v43.00 エディタ））。

### 2. 結果一覧（片側だけ確認（v43.00 エディタ））
凡例: ○ `SetComponentProperty` で書けて読み戻しも一致 / △ 別の手段なら書ける / × 書けない

| 型 | 宣言例 | 可否 | 値・注意 |
|---|---|---|---|
| logic / int / float / string | `@editable P:int = 0` | ○ | `true` / `42` / `1.5` / `"text"` |
| enum | `@editable P:my_enum = my_enum.A` | ○ | `"B"`（値名の文字列） |
| color | `@editable P:color = color{}` | ○ | `{"r":1,"g":0.5,"b":0.25}`（小文字キー） |
| vector3（/Verse.org/SpatialMath） | `@editable P:vector3 = vector3{}` | ○ | `{"forward":10,"left":20,"up":30}`（LUF のキー） |
| rotation | `@editable P:rotation = rotation{}` | ○ | `{"quaternion":{"x":0,"y":0,"z":0.7071,"w":0.7071}}` |
| transform | `@editable P:transform = transform{}` | ○ | `{"translation":{...},"rotation":{"quaternion":{...}},"scale":{...}}` |
| 汎用アセット（未設定・非 option） | `@editable P<public>:material`（mesh / texture / particle_system も同じ） | ○ | `{"refPath":"/<Proj>/.../M_X.M_X"}`。ラッパー `Assets_<型>_0` が自動で作られ、`assetForEditor` に入る |
| 汎用アセット（option） | `@editable P:?material = false` | ○ | 同上 |
| 生成マテリアル型（option / 未設定） | `@editable P:?M_X = false` | ○ | `{"refPath": <M_X のアセット>}` |
| 生成マテリアル型（既定値つき） | `@editable P:M_X = M_X{}` | △ | 値はサブオブジェクト `__verse_0x<hash>_<Field>`。マテリアルのパラメータ（例 `Color`・`Intensity`）を `ObjectToolset.SetProperties` でインスタンスごとに書けた |
| entity | `@editable P:?entity = false` | ○ | entity の refPath |
| entity の配列 | `@editable P:[]entity = array{}` | ○ | `[{"refPath":...}]` |
| 組み込み component | `@editable P:?mesh_component = false`（particle_system_component も同じ） | ○ | 付いている component の refPath（サブクラスも入る） |
| 生成 Niagara component 型 | `@editable P:?NS_X = false` | ○ | NS_X component の refPath |
| subtype(component) | `@editable P:subtype(component) = component` | ○ | `{"refPath":"/<Proj>/_Verse.<Module>-<class>"}`（ListComponentClasses の classPath） |
| concrete_subtype(entity) | `@editable P:concrete_subtype(entity) = entity` | ○ | entity クラスの classPath |
| 具体型デバイス（非 option） | `@editable P:audio_player_device = audio_player_device{}` | ○ | 配置済みデバイスの refPath。ラッパーの `savedActor` に入る。一度もエディタで設定していないフィールドでも書けた |
| 具体型デバイス（option） | `@editable P:?audio_player_device = false` | ○ | 同上。ラッパー `<型>_0` が作られる |
| 抽象型デバイス（option） | `@editable P:?creative_device_base = false` | × | 「abstract type … holds no instance」。具体型にする |
| 入れ子の設定クラス | `@editable P:my_settings = my_settings{}` | △ | `SetComponentProperty` に dict を渡すと**エラーなしで変化しない**。`GetComponentProperty` で得たサブオブジェクトに `ObjectToolset.SetProperties {"Speed":4.0}` なら書ける |
| アセットの配列 | `@editable P:[]material = array{}`（[]texture も同じ） | × | refPath の配列は「not valid Assets_<型>」。`[{"assetForEditor":...}]` は要素 null |
| デバイスの配列 | `@editable P:[]audio_player_device = array{}` | × | 「not valid audio_player_device」 |
| Verse クラスインスタンスの配列 | `@editable P:[]my_settings = array{}` | × | 要素が null |

### 3. コンパイル時の制約（ビルドで確認（v43.00））
- 初期値なしの @editable（例 `RMaterial:material`）は `<public>` が必要（エラー 3593。コンストラクタより公開範囲が狭いと作れないため）。
- component は `<concrete>` にできない（基底の `Entity` メンバーに初期値が無い、エラー 3519）。→ `concrete_subtype(component)` の @editable は既定値を置けない。`subtype(component)` か `concrete_subtype(entity)` を使う。
- `creative_device_base` は抽象クラスなので既定値に `creative_device_base{}` を書けない（エラー 3571）。
- マテリアルを作ると、Verse 側にマテリアルと同名の `material` サブクラスが生成され、パラメータが `@editable var` になる。Niagara は `particle_system_component` のサブクラス `NS_X` と、`NS_X_asset:particle_system` の 2 つが生成される。

### 4. 未検証（v43.10）
- 書いた値が保存・再読込後も残るか（レベル保存を伴うため未実施。6 の `creative_prop_asset` は保存されなかった）。
- 実行時（セッション）に Verse から読んだ値が一致するか。
- sound_wave（AssetToolset のクラスフィルタで SoundWave の検索も拒否された）。animation_sequence は 5 で確認。

### 5. 追加の実測（片側だけ確認（v43.10 エディタ））
- **デバイス参照を `ObjectToolset.SetProperties` で書くとき**は、欄に直接アクタのパスを入れると「is not valid <デバイス型> for property '__verse_0x…_<Field>'」で失敗する。欄の値はラッパーのオブジェクトで、実体はその `savedActor`。component に `{"<field>.savedActor": "<アクタのパス>"}` のドット付きキーで書くか、ラッパーの refPath を `instance` にして `savedActor` を書く。読み戻しもラッパーの `savedActor` を読む。`ObjectToolset` の引数名は `instance`・`values`（JSON 文字列）・`properties`（`object` ではない）。
```python
# 断片
# call(toolset, tool, args) は MCP のツールを呼ぶ自作ヘルパー
import json
vals = {f"counter{90 + i}.savedActor": path for i, path in enumerate(device_paths)}
call("EditorToolset.ObjectToolset", "SetProperties", {"instance": comp, "values": json.dumps(vals)})
w = call("EditorToolset.ObjectToolset", "GetProperties", {"instance": comp, "properties": ["counter90"]})
call("EditorToolset.ObjectToolset", "GetProperties", {"instance": w["counter90"], "properties": ["savedActor"]})
```
- **`animation_sequence` の欄**には、アセットの素のパス（`/<Proj>/<Folder>/AS_X.AS_X`）を `SetComponentProperty` で渡す。Verse が生成する入れ物（`/<Proj>/_Verse/Assets.Default__<Folder>:__verse_0x…_AS_X`）を渡すと「is the holder … keeps its reference in, not something it can point at」で拒否される。通ると component の中に `Assets_animation_sequence_0` の入れ物が作られる。
- `RenameEntity` の後は entity と component のパスが変わる。古い参照で呼ぶと「is not valid BaseComponent」。名前を変えたら参照を取り直す。
- NPC の定義の中の Verse の behavior（キャラクターの修飾子の下）は、`EntityToolset` の `Component` 引数に「not valid BaseComponent」で渡せない。プレハブの中は `<pkg>.Default__<Name>_C:...` の refPath で読める。

### 6. `creative_prop_asset` は書いても保存されない（片側だけ確認（v43.10 エディタ））
- `@editable P:creative_prop_asset = DefaultCreativePropAsset` に `SetComponentProperty` / `ObjectToolset`（ラッパー `Devices_creative_prop_asset` の `assetForEditor` に prop BP の `_C`）/ Python で書くと、エディタ上では読み戻せるが、保存したファイルには入らず、読み込み直すと既定（ピンクの箱）に戻った。BP を直接渡すと型不一致、既定オブジェクトは「asset reference policy」で拒否。8 通り以上すべて失敗し、保存されたのは詳細パネルで入れた物だけ。Prefab の中の同じ欄も同じ。
- 保存されたかは、読み戻しでなく保存ファイル（.umap / 外部アクタの .uasset）のバイナリに `<BP名>_C` があるかで確かめる。
- 一方、レベルに置いた `creative_prop` への参照（`@editable P:creative_prop`）は、デバイスと同じく `savedActor` のラッパーで、アクタのパスを渡せば保存・再読込後も残った（試した範囲では全件）。
- 使い分けと運用は [04_Gameplay_Platform/CreativePropAssetsAndSpawn](../04_Gameplay_Platform/CreativePropAssetsAndSpawn.md) の 1。

## アンチパターン
- `SetComponentProperty` がエラーを返さなかったことを「書けた」とみなす（入れ子クラスは黙って無視される）。
- アセットやデバイスを配列の @editable にする（MCP では 1 要素も入らない）。個別フィールドを並べるか、entity の配列にする。
- `?creative_device_base` のような抽象型の @editable を自動投入の対象にする。

## 関連
- [McpFriendlyEditableDesign](McpFriendlyEditableDesign.md)
- [McpCapabilityMatrix](McpCapabilityMatrix.md)
- [04_Gameplay_Platform/CreativePropAssetsAndSpawn](../04_Gameplay_Platform/CreativePropAssetsAndSpawn.md)
