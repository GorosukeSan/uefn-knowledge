# 座標系の対応と BP Actor → entity 変換

> 要約: MCP ツール（UE の XYZ）と Scene Graph / Verse SpatialMath（Forward/Left/Up）の座標対応、MCP で entity を作るときの Transform の扱い、BP Actor を entity 階層へ移す手順。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- 親を指定して entity を作ると location が親相対になり、意図より大きく離れた場所に置かれた事故がある。
- `SetEntityTransform` に位置だけ渡すと回転 0・スケール 1 に戻る。
- MCP には BP の SCS ツリーを読むツールが無い（v44.00 時点）。

## 解決策

### 1. 座標の対応
- Forward = X、Left = −Y、Up = Z（Y だけ符号反転、スケール不変）。
- MCP の Actor / Scene / Entity 系ツールは UE の XYZ で受け渡し、保存時に変換されるので**読み替え不要**（反転させると鏡写し。片側だけ確認（v43.00）。v44.00 では照合していない）。`transform_component.LocalTransform` を直接読んだ値を戻すときだけ left → −y。
- Verse の `/Verse.org/SpatialMath` と `/UnrealEngine.com/Temporary/SpatialMath` は同名別型。`FromVector3` / `FromRotation` / `FromTransform`（Y 反転）、`FromScalarVector3`（スケール）で変換し、1 つの計算内で混ぜない。Temporary 側は v44.00 のリリースノートで非推奨とされているので、新しいコードは `/Verse.org/SpatialMath`（LUF）で書く（→ [01_VerseLanguage/SpatialMathTypes](../01_VerseLanguage/SpatialMathTypes.md)）。`MakeRotation(Up, +a)` は UE の yaw と逆向き。
- 描画行列は鏡像にならないので、マテリアルを FLU 用に作り直す必要はない。板ポリ（カメラ向き揃え＋片面マテリアル）が表示されない場合は変換時の roll の符号を疑う。

### 2. MCP での entity 作成手順（要点。正本は [05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)）
- v44.00 の MCP では、下の `CreateEntity` / `SetEntityTransform` / `GetEntityTransform` / `ReparentEntity` は `EntityEditor.SceneGraphEditorSubsystem` にある（ツール一覧で確認。片側だけ確認（v44.00）。v43.x の `ValkyrieToolset.EntityToolset` から移った）。座標の扱いが v43.00 と同じかは v44.00 では照合していない。
- 作成 → `SetEntityTransform`（常にワールド）で位置・回転・スケールを**全部**入れ直す → `GetEntityTransform` で読み返す。親付き `CreateEntity` の座標は親相対になり、位置だけの `SetEntityTransform` は回転 0・スケール 1 に戻る。手順・癖の詳細は上のページを見る。
- 座標の検証はツール往復ではなく別系統（LocalTransform との照合、ワールドへのレイ当て、空中での親子試験）で行う。

### 3. BP Actor → entity 変換
1. `.uasset` の名前テーブルから `<Name>_GEN_VARIABLE` を抜き、コンポーネント名を得る。
2. `EditorToolset.ObjectToolset` の `GetProperties`（v43.12 まではツール名 `ObjectTools.get_properties`）に `<BP>.<BP>_C:<Name>_GEN_VARIABLE` を渡して StaticMesh / OverrideMaterials / Relative* を読む（BP 本体を渡すと CDO で SCS・親は読めない）。
3. 親子は Transform から逆算（親スケールが掛かっていれば親メッシュの子）。
4. 対応: root → 機能 component を持つ親 entity、StaticMesh → 1 entity 1 mesh、PointLight → `SourceLength > 0` なら capsule_light、0 なら sphere_light（`LightColor` → `ColorFilter`）。
5. BP の衝突・ロジックは自動では移らない。Verse から消せない静的メッシュアクターを動かしたい場合は entity で作り直す。

### 4. 親子と座標の照合試験（片側だけ確認（v43.00。エディタ上の値）、15/15 一致）
自前で UE の回転行列（FRotationMatrix）から期待値を計算し、MCP の読み返しと照合した。エディタ上（実行前）の値。
| 試験 | 結果 |
|---|---|
| 親（yaw 90・スケール 2）の下に `CreateEntity` で (100,0,0) | 親相対として解釈され、ワールドは親の回転・スケール込みの位置 |
| `LocalTransform` の読み値 | (forward, left, up) = (X, −Y, Z)。ローカル +Y 50 は left −50 |
| 子に `SetEntityTransform`（ワールド） | ワールドどおりに置かれ、LocalTransform は親の回転・スケールで割り戻した値に再計算される |
| 親を動かす | 子のワールド位置が追従する |
| `ReparentEntity`（付け替え・親なしへの外し） | どちらもワールド位置を保つ（ローカルが再計算される）。`newParent` を省くとレベル直下へ外れる |
| 親の pitch 30・yaw 45・roll 60 の合成 | 子のワールド位置・回転とも UE の回転順（FRotator）どおり |
| 親の非一様スケール (1,3,0.5)・鏡像スケール (−1,1,1) | 子のオフセットに軸ごとに掛かる（UE と同じ） |
| 3 段（各段 yaw 45） | 孫のワールド yaw = 90、位置も段ごとの合成どおり |
| prefab の中身 (200,0,0) → インスタンスを yaw 180 で配置 | 中身は prefab ルート相対で、インスタンスの回転が掛かる |
- 結論: 親子の座標計算そのものは UE のアクタ階層と同じ規則で、矛盾は無い。事故の原因は「どの API が親相対か」の取り違えだけ（作成時の transform は親相対、`SetEntityTransform` / `GetEntityTransform` はワールド、`LocalTransform` は LUF の親相対）。
- 実行中（Verse の `SetGlobalTransform` / `SetLocalTransform`）の挙動はこの試験では未確認。
- `LocalTransform` は「親、または `SetOrigin` で指定した origin」相対。v44.00 の digest では entity 自身が `origin` を実装しているので、別の entity を origin にしたときは、その entity の global transform 相対になる（digest の宣言。→ [RuntimeEntityConstruction](RuntimeEntityConstruction.md) の 4）。v43.12 までは、entity を別の entity の origin にするには `entity_origin{Entity := X}` が必要だった。

### 5. prefab の子を `GetEntityTransform` で読むと (0,0,0) が返る（片側だけ確認）
- prefab 内の子の位置は `GetEntityTransform` では 0 に見える。実際の相対位置は `transform_component` の `LocalTransform` で読む。配置したインスタンス側で確かめるのが確実。
- 親を指定して作った entity の座標が親相対になる事故は、後から位置を合わせる作業でも起きる。配置後に `SetEntityTransform` で絶対位置へ合わせる。

## アンチパターン
- MCP の値を手で Y 反転する。
- 位置だけ SetEntityTransform する。
- 親付き作成の transform にワールド座標を渡す（親相対として二重に掛かる）。

## 関連
- [01_VerseLanguage/SpatialMathTypes](../01_VerseLanguage/SpatialMathTypes.md)
- [05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md)
