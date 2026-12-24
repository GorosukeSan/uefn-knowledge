# creative_prop のアセット・SpawnProp・見た目の付け替え

> 要約: propを`SpawnProp`で出したら大きさが違う、色を付けたのにゲームでは戻る、設定が保存されない。そんなpropまわりのつまずきと対処をまとめます。
> 対象: UEFN v43.10

## このページで扱うこと

propのBlueprint（`creative_prop_asset`）を作り、Verseから出したり、見た目を付け替えたり、床や壁をpropで組んだりするときの話です。保存時の`Illegal reference to private object`や、`SpawnProp`を`if`の中で呼んだときの3512もここで扱います。

`creative_prop_asset`は`<epic_internal>`の型なので、Verseからは作れません。値は`@editable`で受け取るしかなく、その欄はMCPから保存できません。

また、propはエディタの見た目とゲームの見た目が食い違うことがあります。エディタの表示だけで判断しないようにしましょう。物理で動かすpropの話は[PhysicsPropControl](PhysicsPropControl.md)にあります。

## アセットの欄と出し方

### 1. `creative_prop_asset`の`@editable`は人が詳細パネルで入れる

MCP（`SetComponentProperty` / `ObjectToolset`）やPythonで書くと、エディタ上では読み戻せても保存されません。読み込み直すと、デフォルトのピンクの箱（`DefaultCreativePropAsset`）に戻りました（[05_Tooling_AIWorkflow/McpEditableTypeMatrix](../05_Tooling_AIWorkflow/McpEditableTypeMatrix.md)の6）。

Prefabの中の欄（配列を含む）も同じで、componentを置き直すと空に戻ります。未設定のまま実行するとデフォルトのprop（物理なし）が出るので、物理で動かすつもりの物が動きません。

そこで、アセットの欄だけ人が詳細パネルで入れて、数値・entity・置いたアクタの参照はMCPで入れます。人に頼むときは「欄 / 入れるアセット」の表を渡して、入れるタイミング（componentを置き直した後）もはっきり伝えましょう。

保存されたかは、エディタの読み戻しではなく、保存したファイルで確かめます。.umapや外部アクタの.uassetのバイナリに`<BP名>_C`があるかを見ます。

```python
data = open(saved_level_or_actor_path, "rb").read()
for name in [b"PropA_C", b"PropB_C"]:
    print(name, data.find(name))   # -1 なら保存されていない
```

一方、レベルに置いた`creative_prop`やデバイスへの参照（`@editable P:creative_prop`）は、MCPからアクタのパスを渡せば、読み込み直した後も残ります。MCPだけで配線を終えたい場合は、置いたpropを隠したり出したりして使い回す方法があります。隠すときは物理も止めます。

### 2. `creative_prop_asset`の欄を持つPrefabはレベルに置かない

Prefabをレベルに置いたままVerseをビルドし直すと、レベルが保存できなくなりました。保存時に`Illegal reference to private object: 'Devices_creative_prop_asset ... Default__<Prefab>_C:...'`が出ます。

Prefabを作り直して、レベルには置かず、実行時にVerseから生成する形にすると保存できました。保存の失敗は、`LogsToolset`（v44.10では`Engine.LogSubsystem`）で`Illegal reference|Can't save`を検索すると見つかります。

### 3. SpawnPropは「位置＋回転」の版を使う

`SpawnProp(Asset, Position, Rotation)`は、digestの説明では「`creative_prop_asset`に定義した相対スケールを適用する」とされています。一方、`SpawnProp(Asset, Transform)`で出すと、BP側で付けたスケールが1倍に戻っていました。スケールを付けたpropは、位置と回転の版で出してあげましょう。

位置と回転はcmです（`/UnrealEngine.com/Temporary/SpatialMath`）。上限はscript deviceあたり100、島全体で200で、超えると`spawn_prop_result.TooManyProps`です。

もう1つ、`SpawnProp`自体は`<transacts>`ですが、包んだ自作関数に指定子を付けないと、デフォルトでno_rollbackになります。そのため`if`の条件の中で呼ぶと3512になりました。条件の外で通常の文として受けてから判定してください（[01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)の1）。

## 見た目と当たり判定

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /UnrealEngine.com/Temporary/SpatialMath }

# ボタンを押すと、この装置の位置に prop を出す
prop_spawn_device := class(creative_device):
    # 値は人が詳細パネルで入れる
    @editable
    PropAsset:creative_prop_asset = DefaultCreativePropAsset

    @editable
    SpawnButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        SpawnSubscription := SpawnButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            SpawnSubscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        Here := GetTransform()
        # 位置＋回転の版。条件の外で受けてから判定する
        Result := SpawnProp(PropAsset, Here.Translation, Here.Rotation)
        if (Prop := Result(0)?):
            Print("出せた")
        else if (Result(1) = spawn_prop_result.TooManyProps):
            Print("prop の上限を超えた")
        else:
            Print("出せなかった")
```

`SpawnProp`は条件の外で呼んで、返ってきた値を`if`で調べています。propが取れなかった場合は、上限超えかそれ以外かを結果のenumで分けます。

### 4. prop BPのメッシュの指定は2か所そろえる

propのBlueprintには、アクタ側とコンポーネント側の2か所にメッシュの指定があります。片方だけ直しても見た目が変わりません。両方そろえて、当たり判定も形に合わせます。

### 5. 配置ごとのマテリアル上書きはゲームで効かない → 色はメッシュに持たせる

レベルに置いたpropに`override_materials` / `set_material`で色を付けると、エディタでは正しく見えます。ところがゲームでは、全部メッシュデフォルトのマテリアルになりました（v43.12）。

色違いは、「形 × 色」のメッシュ（マテリアル枠のデフォルトを変えた複製）と、それぞれのprop BPを作ります。実行時に色を変える場合は、Verseの`SetMaterial`を使います（[03_UI_Presentation/MaterialParametersFromVerse](../03_UI_Presentation/MaterialParametersFromVerse.md)の7）。見た目はセッションで見てください。

### 6. 床・壁は当たり判定のあるpropで組む

Pythonで並べた静的メッシュのアクタ（`FortStaticMeshActor`）の床では、当たり判定が効いていませんでした（v43.12）。

物理オフ・当たり判定ありのprop BPに置き換えると、物理のpropが床で止まりました。ちなみに、物理オフのpropは「物理propの数」の警告にも数えられません。

作り直したときに戻らないように、生成スクリプトもpropを置く方式にしておきましょう。Scene Graphの当たり判定（`FindSweepHits`）も、静的メッシュのアクタを素通りします（[02_SceneGraphDesign/SceneGraphApiConstraints](../02_SceneGraphDesign/SceneGraphApiConstraints.md)）。

### 7. 同じアセットへメッシュを再インポートすると当たり判定が自動で付く

当たり判定の無かったメッシュを作り直して同じアセットへ取り込むと、当たり判定が付いて、プレイヤーが中に入れなくなりました。`StaticMeshToolset`の`RemoveCollisions`（＋`SetCollisionComplexity`）でメッシュ側を消して、置いた側もNoCollisionにしてください。

同じアセットへの再インポート自体は、レベルやVerseの参照を保てるので有効です。UVの並びを元に合わせれば、見た目も保てます。

### 8. 見た目の付け替えは「事前に親子付けしたprop ＋ SetMesh / SetMaterial」

頭飾りやしっぽのようなコスメは、プレイヤーのpropに、当たり判定なしのpropを部位ごとに1つ親子付けしておきます。実行時は`SetMesh` / `SetMaterial`で替えるだけです。位置合わせはメッシュ側で、「頭の上」「後ろ」に寄せて作ります。

何も付けないときは、極小の見えないメッシュ（0.1 cmの三角形など）にします。`Show()`は当たり判定も有効にするので、見せる・隠すには使わないでください。

メッシュを替えても前のマテリアルの上書きが残ります。替えるたびに全部のマテリアル枠を当て直してあげましょう。最後に当てた見た目を覚えておき、変わったときだけ当てます。

`creative_prop`にScene Graphのentityを親子付けするAPIは、v43.12時点ではありません。Niagaraなどpropに付いてくる物は、propのBPに入れてレベルで親子付けします（[03_UI_Presentation/NiagaraAndCharacterVFX](../03_UI_Presentation/NiagaraAndCharacterVFX.md)の6）。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

# 見た目 1 種類分
prop_look := class<concrete>:
    @editable
    Mesh:?mesh = false

    # マテリアル枠の順に並べる
    @editable
    Materials:[]material = array{}

# 親子付け済みの prop の見た目を、ボタンで順に付け替える
prop_look_device := class(creative_device):
    @editable
    Looks:[]prop_look = array{}

    @editable
    Target:creative_prop = creative_prop{}

    @editable
    ChangeButton:button_device = button_device{}

    var LookIndex:int = 0

    OnBegin<override>()<suspends>:void =
        ChangeSubscription := ChangeButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            ChangeSubscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if:
            Look := Looks[LookIndex]
            NewMesh := Look.Mesh?
        then:
            Target.SetMesh(NewMesh)
            # 前の上書きが残るので、全部の枠を当て直す
            for (Index -> NewMaterial : Look.Materials):
                Target.SetMaterial(NewMaterial, ?Index := Index)
        if (Looks.Length > 0, Next := Mod[LookIndex + 1, Looks.Length]):
            set LookIndex = Next
```

節8の付け替えの例です。メッシュを`SetMesh`で替えたあと、並べたマテリアルを全部の枠へ当て直します。メッシュとマテリアルは`@editable`で受け取るので、プロジェクトのアセットを詳細パネルで入れてください。

## propの一覧を作る

### 9. `creative_prop_asset`に入れられるpropの一覧を取る

Verseのdigestには、propのアセットが出てきません。どのプロジェクトのAssets digestにも`creative_prop_asset`の値はなく、v43.10時点ではVerseから名前で参照する方法もありません。

エディタ上では、欄の型は`/VerseDevices/_Verse/VNI/VerseDevices.Devices_creative_prop_asset`（オブジェクトへの参照）です。そのオブジェクトの`assetForEditor`に、propのBlueprintクラス（`..._C`）が入ります。デフォルト値は`/VerseDevices/_Verse/VNI/VerseDevices.Default__Devices:__verse_0x88F30926_DefaultCreativePropAsset`で、`assetForEditor`は空です。

一覧は、エディタのPythonでアセットレジストリの`BlueprintGeneratedClass`を引いて作ります。タグ`NativeParentClass`がBuildingPropの派生のものに絞ってください。プロジェクトのContentで作ったpropのBlueprintも、同じ条件で入ります。

v43.10の結果は21,743クラスでした。内訳はBuildingPropが19,938、BuildingPropWallが1,171、FortCreativeDeviceProp（デバイス）が484、ほか少数です。置き場所は`/Game`が約1.2万で、残りはWildEstate・Hera・Hermes・CRG_Propsなどの各プラグインです。

なお、この値はMCPからは入れられません。`SetDeviceProperty`にBlueprintクラスのパスを渡すと「is not valid Devices_creative_prop_asset」になります。`ObjectToolset.SetProperties`で包みのオブジェクトを新しく作っても同じです。値は既にあるオブジェクトへの参照で、メモリ上にはデフォルトの2つしかありませんでした。

欄は1の通り人が詳細パネルで入れて、この一覧は「どれを入れるか」を渡す表として使いましょう。

## 関連
- [PhysicsPropControl](PhysicsPropControl.md)
- [05_Tooling_AIWorkflow/McpEditableTypeMatrix](../05_Tooling_AIWorkflow/McpEditableTypeMatrix.md)
- [03_UI_Presentation/MaterialParametersFromVerse](../03_UI_Presentation/MaterialParametersFromVerse.md)
