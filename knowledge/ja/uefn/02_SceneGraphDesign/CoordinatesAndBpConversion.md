# 座標系の対応と BP Actor → entity 変換

> 要約: MCPで置いたentityが鏡写しになる、思ったより遠くに出る、という場合に、座標の対応とTransformの扱い、BP Actorの移し方を紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認

MCPツール（UEのXYZ）とScene GraphやVerseのSpatialMath（Forward / Left / Up）は、座標の表し方が違います。親を指定してentityを作るとlocationが親相対になり、意図より大きく離れた場所に置いてしまった事故もあります。

ほかにも、`SetEntityTransform`に位置だけを渡すと、回転0・スケール1に戻ります。MCPにはBPのSCSツリーを読むツールもありません（v44.00の時点）。

## 座標と変換の扱い方

### 1. 座標の対応
Forward = X、Left = −Y、Up = Zです。Yだけ符号が反転して、スケールは変わりません。

MCPのActor / Scene / Entity系のツールは、UEのXYZで受け渡しできます。保存時に変換されるので、読み替えはいりません。自分で反転させると鏡写しになります。`transform_component.LocalTransform`を直接読んだ値を戻すときだけ、left → −yにしてください。

Verseの`/Verse.org/SpatialMath`と`/UnrealEngine.com/Temporary/SpatialMath`は、名前が同じでも別の型です。`FromVector3` / `FromRotation` / `FromTransform`（Y反転）や`FromScalarVector3`（スケール）で変換して、1つの計算の中で混ぜないようにします。

Temporary側は非推奨とされているので、新しいコードは`/Verse.org/SpatialMath`（LUF）で書きましょう（[01_VerseLanguage/SpatialMathTypes](../01_VerseLanguage/SpatialMathTypes.md)）。ちなみに、`MakeRotation(Up, +a)`はUEのyawと逆向きです。

描画の行列は鏡像にならないので、マテリアルをFLU用に作り直す必要はありません。もしカメラに向ける片面マテリアルの板ポリが表示されない場合は、変換時のrollの符号を疑ってみてください。

#### 使用例: UEの座標をVerseで置く

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

ue_position_component<public> := class<final_super>(component):
    # UE の座標（cm）。MCP で読める値と同じ並び
    @editable
    UeX<public>:float = 0.0

    @editable
    UeY<public>:float = 0.0

    @editable
    UeZ<public>:float = 0.0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        MoveTo(UeX, UeY, UeZ)

    MoveTo<private>(X:float, Y:float, Z:float):void =
        Current := Entity.GetGlobalTransform()
        NewTransform := transform:
            # Forward = X、Left = -Y、Up = Z
            Translation := vector3{Forward := X, Left := -Y, Up := Z}
            # 回転とスケールは今の値を引き継ぐ
            Rotation := Current.Rotation
            Scale := Current.Scale
        Entity.SetGlobalTransform(NewTransform)
```
（型チェック済み・v44.10）

MCPで読んだ座標をそのまま入れられるようにして、Yの符号の反転はVerse側の1か所にまとめています。位置だけを渡すと回転とスケールが戻るので、今の値を引き継ぎます。型チェックまでで、UEFNでは動かしていません。

### 2. MCPでentityを作る手順
ここは要点だけです。詳しくは[05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)を見てください。

`CreateEntity` / `SetEntityTransform` / `GetEntityTransform` / `ReparentEntity`は、`EntityEditor.SceneGraphEditorSubsystem`にあります（v43.xの`ValkyrieToolset.EntityToolset`から移りました）。

手順は、作成してから`SetEntityTransform`（常にワールド）で位置・回転・スケールを全部入れ直し、`GetEntityTransform`で読み返す、の順です。親付きの`CreateEntity`の座標は親相対になるためです。

座標の検証は、同じツールの往復で済ませないでください。LocalTransformとの照合、ワールドへのレイ当て、空中での親子の試験など、別の方法で確かめます。

### 3. BP Actorをentityに変換する
1. `.uasset`の名前テーブルから`<Name>_GEN_VARIABLE`を抜き出して、コンポーネント名を調べます。
2. `EditorToolset.ObjectToolset`の`GetProperties`（v43.12まではツール名`ObjectTools.get_properties`）に`<BP>.<BP>_C:<Name>_GEN_VARIABLE`を渡して、StaticMesh / OverrideMaterials / Relative*を読みます。BP本体を渡すとCDOになり、SCSや親は読めません。
3. 親子はTransformから逆算します。親のスケールが掛かっていれば、親メッシュの子です。
4. rootは機能componentを持つ親entityに、StaticMeshは1entityに1meshで対応させます。PointLightは、`SourceLength > 0`ならcapsule_light、0ならsphere_lightです（`LightColor` → `ColorFilter`）。
5. BPの衝突とロジックは自動では移りません。Verseから消せない静的メッシュアクターを動かしたい場合は、entityで作り直します。

### 4. 親子と座標を照合した試験
自分でUEの回転行列（FRotationMatrix）から期待値を計算して、MCPの読み返しと照合しました。15/15が一致しています。値はエディタ上（実行前）のものです。

| 試験 | 結果 |
|---|---|
| 親（yaw 90・スケール2）の下に`CreateEntity`で(100,0,0) | 親相対として解釈され、ワールドは親の回転・スケール込みの位置 |
| `LocalTransform`の読み値 | (forward, left, up) = (X, −Y, Z)。ローカル+Y 50はleft −50 |
| 子に`SetEntityTransform`（ワールド） | ワールドどおりに置かれ、LocalTransformは親の回転・スケールで割り戻した値に再計算 |
| 親を動かす | 子のワールド位置が追従 |
| `ReparentEntity`（付け替え・親なしへの取り外し） | どちらもワールド位置を維持（ローカルは再計算）。`newParent`を省くとレベル直下 |
| 親のpitch 30・yaw 45・roll 60の合成 | 子のワールド位置・回転ともUEの回転順（FRotator）どおり |
| 親の非一様スケール(1,3,0.5)・鏡像スケール(−1,1,1) | 子のオフセットに軸ごとに反映（UEと同じ） |
| 3段（各段yaw 45） | 孫のワールドyaw = 90、位置も段ごとの合成どおり |
| prefabの中身(200,0,0) → インスタンスをyaw 180で配置 | 中身はprefabルート相対で、インスタンスの回転が反映 |

つまり、親子の座標計算そのものは、UEのアクタ階層と同じ規則です。事故の原因は「どのAPIが親相対か」の取り違えでした。作成時のtransformは親相対、`SetEntityTransform` / `GetEntityTransform`はワールド、`LocalTransform`はLUFの親相対です。

実行中にVerseの`SetGlobalTransform` / `SetLocalTransform`を使った場合の動きは、この試験では見ていません。

また、`LocalTransform`は「親、または`SetOrigin`で指定したorigin」が基準です。entity自身が`origin`を実装しているので、別のentityをoriginにできます。その場合は、そのentityのglobal transformからの相対になります（[RuntimeEntityConstruction](RuntimeEntityConstruction.md)の4）。v43.12までは、`entity_origin{Entity := X}`が必要でした。

### 5. prefabの子は`GetEntityTransform`で(0,0,0)になる
prefab内の子の位置は、`GetEntityTransform`では0に見えます。実際の相対位置は、`transform_component`の`LocalTransform`で読んでください。配置したインスタンス側で確かめるのが確実です。

親を指定して作ったentityが親相対になる事故は、後から位置を合わせる作業でも起きます。配置したあとに、`SetEntityTransform`で絶対位置へ合わせましょう。

## やりがちな失敗
- MCPの値を、手でY反転する。
- 位置だけを`SetEntityTransform`する。
- 親付きで作るときのtransformに、ワールド座標を渡す（親相対として二重に掛かります）。

## 確認したこと
- 片側だけ確認（v43.00）: 1のMCPツールの座標の受け渡し。v44.00では照合していません。
- 片側だけ確認（v44.00）: 2のツールの場所（ツール一覧で確認）。座標の扱いがv43.00と同じかは照合していません。
- 片側だけ確認（v43.00。エディタ上の値）: 4の試験。実行中の挙動は未確認です。
- 片側だけ確認: 5の`GetEntityTransform`の値。
- Temporary側の非推奨はv44.00のリリースノート、originの扱いはdigestの宣言をもとにしています。

## 関連
- [01_VerseLanguage/SpatialMathTypes](../01_VerseLanguage/SpatialMathTypes.md)
- [05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md)
