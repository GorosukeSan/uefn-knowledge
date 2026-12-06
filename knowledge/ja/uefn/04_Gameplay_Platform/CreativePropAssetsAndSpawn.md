# creative_prop のアセット・SpawnProp・見た目の付け替え

> 要約: prop の Blueprint（`creative_prop_asset`）を作り、Verse から出す・見た目を付け替える・床や壁を prop で組むとき。MCP で保存できない欄、SpawnProp の 2 つの版の違い、配置ごとのマテリアルが効かない件、当たり判定の落とし穴。保存時の `Illegal reference to private object`、`SpawnProp` を `if` の中で呼んだときの 3512 もここ。
> 対象: UEFN v43.10 ／ 確かさ: 片側だけ確認が中心。v43.12 で見たものは項目ごとに版を書いた

## 問題 / 背景
- `creative_prop_asset` は `<epic_internal>` の型で、Verse からは作れない。値は `@editable` で受け取るしかなく、その欄は MCP から保存できない（1）。
- prop はエディタの見た目とゲームの見た目が食い違うことがある（5）。エディタの表示で判断できない。
- 物理で動かす prop の動かし方は [PhysicsPropControl](PhysicsPropControl.md)。

## 解決策

### 1. `creative_prop_asset` の `@editable` は人が詳細パネルで入れる（片側だけ確認（v43.10））
- MCP（`SetComponentProperty` / `ObjectToolset`）や Python で書くと、エディタ上では読み戻せるが保存されず、読み込み直すと既定（ピンクの箱 = `DefaultCreativePropAsset`）に戻った（詳細は [05_Tooling_AIWorkflow/McpEditableTypeMatrix](../05_Tooling_AIWorkflow/McpEditableTypeMatrix.md) の 6）。
- Prefab の中の同じ欄（配列を含む）も同じで、component を置き直すと空に戻る。未設定のまま実行すると既定の prop（物理なし）が出るので、物理で動かすつもりの物が動かない。
- 分担: アセットの欄だけ人が詳細パネルで入れ、残り（数値・entity・置いたアクタの参照）は MCP で入れる。人に頼むときは「欄 / 入れるアセット」の表を渡し、頼むタイミング（component の置き直しの後）をはっきり書く。
- 保存されたかは、エディタの読み戻しではなく、保存したファイル（.umap / 外部アクタの .uasset）のバイナリに `<BP名>_C` があるかで確かめる。

```python
data = open(saved_level_or_actor_path, "rb").read()
for name in [b"PropA_C", b"PropB_C"]:
    print(name, data.find(name))   # -1 なら保存されていない
```
- 対して、**レベルに置いた `creative_prop` やデバイスへの参照**（`@editable P:creative_prop`）は、MCP からアクタのパスを渡せば保存・読み込み直し後も残る。MCP だけで配線を終えたいなら「置いた prop を隠す / 出すで使い回す」方式が取れる（隠すときは物理も止める）。

### 2. `creative_prop_asset` の欄を持つ Prefab はレベルに置かない（片側だけ確認（v43.10）。回避後の実行時の動作は v43.10 時点で未検証）
- Prefab をレベルに置いたまま Verse をビルドし直すと、保存時に `Illegal reference to private object: 'Devices_creative_prop_asset ... Default__<Prefab>_C:...'` が出て、レベルが保存できなくなった（MCP で試した参照が残っていたのも一因）。
- Prefab を作り直し、レベルには置かず実行時に Verse から生成する形にして、保存できるようになった。
- 保存の失敗は `LogsToolset` で `Illegal reference|Can't save` を検索すると見つかる。

### 3. SpawnProp は「位置＋回転」の版を使う（公式ドキュメント（v43.10 の digest の宣言））
- `SpawnProp(Asset, Position, Rotation)` は「`creative_prop_asset` に定義した相対スケールを適用する」（digest の説明）。`SpawnProp(Asset, Transform)` で出すと、prop の BP 側で付けたスケールが 1 倍に戻っていた（片側だけ確認（v43.10））。
- 位置・回転は cm（`/UnrealEngine.com/Temporary/SpatialMath`）。上限は script device あたり 100・島全体で 200（`spawn_prop_result.TooManyProps`）。
- `SpawnProp` 自体は `<transacts>` だが、包んだ自作関数に指定子を付けないと既定で no_rollback になり、`if` の条件の中で呼ぶと 3512 になった（条件の外で通常の文で受けてから判定する。[01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md) の 1）。

### 4. prop BP のメッシュの指定は 2 か所そろえる（片側だけ確認（v43.10））
- prop の Blueprint には、アクタ側とコンポーネント側の 2 か所にメッシュの指定がある。片方だけ直すと見た目が変わらなかった（別の種類が同じ見た目、全種類が同じ箱）。両方そろえ、当たり判定も形に合わせる。

### 5. 配置ごとのマテリアル上書きはゲームで効かない → 色はメッシュに持たせる（片側だけ確認（v43.12））
- レベルに置いた prop に `override_materials` / `set_material` で色を付けると、エディタでは正しく見えたが、ゲームでは全部メッシュ既定のマテリアルになった（実行時にメッシュ既定のマテリアルから作り直すため、と見られる）。
- 色違いは「形 × 色」のメッシュ（マテリアル枠の既定を変えた複製）と、それぞれの prop BP を作る。実行時に変えるなら Verse の `SetMaterial`（[03_UI_Presentation/MaterialParametersFromVerse](../03_UI_Presentation/MaterialParametersFromVerse.md) の 7）。
- エディタの見た目では判断できないので、セッションで確かめる。

### 6. 床・壁は当たり判定のある prop で組む（置き換えた後に当たることは片側だけ確認（v43.12）。置き換える前に当たらなかった原因は未検証）
- Python で並べた静的メッシュのアクタ（`FortStaticMeshActor`）の床では、当たり判定が効いていなかった（アクタの種類のせいか、メッシュ側に当たり判定が無かったせいかは切り分けていない）。物理オフ・当たり判定ありの prop BP に置き換えると、物理の prop が床で止まり、荷物も床に乗った（ゲームで確認）。物理オフの prop は「物理 prop の数」の警告にも数えられない。
- 生成スクリプトも prop を置く方式にしておく（作り直したときに戻らないように）。Scene Graph の当たり判定（`FindSweepHits`）も静的メッシュのアクタを素通りする（[02_SceneGraphDesign/SceneGraphApiConstraints](../02_SceneGraphDesign/SceneGraphApiConstraints.md)）。

### 7. 同じアセットへメッシュを再インポートすると当たり判定が自動で付く（片側だけ確認（v43.10））
- 当たり判定の無かったメッシュを作り直して同じアセットへ取り込み直したら、当たり判定が付き、プレイヤーが中に入れなくなった。`StaticMeshToolset` の `RemoveCollisions`（＋ `SetCollisionComplexity`）でメッシュ側を消し、置いた側も NoCollision にする。
- 同じアセットへの再インポート自体は、レベルや Verse の参照を保てるので有効（UV の並びを元に合わせれば見た目も保てる）。

### 8. 見た目の付け替えは「事前に親子付けした prop ＋ SetMesh / SetMaterial」（片側だけ確認（v43.12））
- 頭飾りやしっぽなどのコスメは、プレイヤーの prop に当たり判定なしの prop を部位ごとに 1 つ親子付けしておき、実行時は `SetMesh` / `SetMaterial` だけで替える。位置合わせはメッシュ側で行う（「頭の上」「後ろ」に寄せて作る）。
- 付けないときは極小の見えないメッシュ（0.1 cm の三角形など）にする。`Show()` は当たり判定も有効にする（digest の説明）ので、見せる・隠すには使わない。
- メッシュを替えても前のマテリアルの上書きが残るので、替えるたびに全部のマテリアル枠を当て直す。最後に当てた見た目を覚え、変わったときだけ当てる。
- `creative_prop` に Scene Graph の entity を親子付けする API は無い（v43.12 時点）。prop に付いてくる物（Niagara など）は prop の BP に入れて、レベルで親子付けする（[03_UI_Presentation/NiagaraAndCharacterVFX](../03_UI_Presentation/NiagaraAndCharacterVFX.md) の 6）。

### 9. `creative_prop_asset` に入れられる prop の一覧を取る（片側だけ確認（v43.12））
- Verse の digest には prop のアセットが出てこない（どのプロジェクトの Assets digest にも `creative_prop_asset` の値は無かった）。Verse から名前で参照する方法は v43.10 時点で無い。
- エディタ上の中身: `creative_prop_asset` の欄の型は `/VerseDevices/_Verse/VNI/VerseDevices.Devices_creative_prop_asset`（オブジェクトへの参照）。そのオブジェクトの `assetForEditor` に prop の Blueprint クラス（`..._C`）が入る。既定値は `/VerseDevices/_Verse/VNI/VerseDevices.Default__Devices:__verse_0x88F30926_DefaultCreativePropAsset`（`assetForEditor` は空）。
- prop の Blueprint は、ネイティブの親が `BuildingProp` の派生のクラス。アセットレジストリで `BlueprintGeneratedClass` を引き、タグ `NativeParentClass` が BuildingProp の派生のものに絞ると一覧になる（エディタの Python で実行する）。
- v43.10 の結果: 21,743 クラス。ネイティブの親の内訳は BuildingProp 19,938・BuildingPropWall 1,171・FortCreativeDeviceProp 484（デバイス）・ほか少数。置き場所は `/Game` が約 1.2 万、残りは各プラグイン（WildEstate・Hera・Hermes・CRG_Props など）。プロジェクトの Content で作った prop の Blueprint も同じ条件で入る。
- 詳細パネルの選択欄がこのうちどれを出すか（デバイス系も選べるか）は v43.10 時点で未検証。
- MCP からは入れられない（片側だけ確認）: `SetDeviceProperty` に Blueprint クラスのパスを渡すと「is not valid Devices_creative_prop_asset」、`ObjectToolset.SetProperties` で包みのオブジェクトを新しく作る形も同じエラー。値は既にある `Devices_creative_prop_asset` オブジェクトへの参照で、メモリ上には既定の 2 つしか無かった。→ 欄は 1 のとおり人が詳細パネルで入れる。一覧は「どれを入れるか」を人に渡す表として使う。

## アンチパターン
- MCP で `creative_prop_asset` を書き、エディタの読み戻しで「入った」と判断する。
- `creative_prop_asset` の欄を持つ Prefab をレベルに置いたまま、Verse を作り直して保存する。
- `SpawnProp(Asset, Transform)` で出し、prop BP のスケールが効くと思い込む。
- 配置ごとのマテリアル上書きで色分けし、エディタの見た目だけで確かめる。
- 静的メッシュのアクタで、物理の prop が乗る床を組む。

## 関連
- [PhysicsPropControl](PhysicsPropControl.md)
- [05_Tooling_AIWorkflow/McpEditableTypeMatrix](../05_Tooling_AIWorkflow/McpEditableTypeMatrix.md)
- [03_UI_Presentation/MaterialParametersFromVerse](../03_UI_Presentation/MaterialParametersFromVerse.md)
