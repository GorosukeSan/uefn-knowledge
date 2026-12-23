# Verse からマテリアルのパラメータを書く（アセットリフレクションと MI の具象クラス）

> 要約: Verseからメッシュの色や発光、数字の表示を変えたいのに、`material`型では名前で書けなくて困るときの方法です。MIの具象クラスを作ってスロットに入れます。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（実機・エディタでの記録。各項目に版を併記）

## materialには名前で書けない

`@editable`の汎用`material`型は、パラメータ名を指定して書き込めません。UE5のDMIのような文字列指定は、v43.00の時点ではありません。

そこで、アセットリフレクションで生成されるMI（マテリアルインスタンス）の具象クラスを使います。`MI_X{}`で作ってvarにパラメータを書き、メッシュの素材スロットに入れる形です。注意したいのは、共有インスタンスを書き換えると、同じインスタンスを使う全部の見た目が変わることです。また、Verseはサーバーで動いて`<predicts>`が使えないので、毎フレーム書いても滑らかに見えない可能性があります。

## 使い方

### 1. アセットリフレクションを有効にし、アセット用モジュールを宣言する

まず`.uplugin`で`EnableVerseAssetReflection: true`にします。アセット用のモジュール宣言ファイルで`Material` / `Mesh` / `UI` / `VFX`などのpublicモジュールに分けて、`using`で参照します。

メッシュはcomponentとしてentityに足せます（`SM_X{Entity := E}`）。`Collidable`と`Queryable`をfalseにすれば、当たらない目印になります。

43.00では、リフレクトしたアセットを持つモジュールがプロジェクト全体から見えるようになりました。名前が衝突したら修飾子を付けるか、usingを見直します。Verseマテリアルの継承に伴って、修飾付きのメンバーアクセスがunknown memberになる場合や、同名の拡張メソッドが衝突する場合もあります。このあたりはv43以降で変わった可能性があり、未検証です。

### 2. 具象クラスを生成 → パラメータを書く → スロットに代入

```verse
# 断片（MI_Marker / SM_Marker はアセットリフレクションで生成される型）
PaintMesh(E:entity, Tint:color, Glow:float):void =
    if (Mesh := E.GetComponent[SM_Marker]):
        Mat := MI_Marker{}           # 個体ごとに新規生成。共有インスタンスは書き換えない
        set Mat.Color = Tint
        set Mat.Glow = Glow          # 発光は 1 を超える値で光らせる
        set Mesh.Body = Mat
```

`MI_Marker{}`で新しいインスタンスを作り、色と発光の強さを書いて、メッシュの素材スロットに入れています。生成するのはM（親マテリアル）ではなくMIの具象クラスです。Mを生成すると、MIで上書きした見た目が無くなってしまいます。

受信が`OnBeginSimulation`より早くても、先にMIへ書いておけば、割り当てたときに反映されます。

生成クラスでは、スカラーは`var X:float`、ベクトルは`var X:color`、テクスチャは`var X:texture`になります。どれも`@editable`にはならず、Verseから別のテクスチャを入れる手段は見つかっていません。MIの生成クラスは親Mのクラスを継承していて、パラメータはMの側に出ます。

ピースごとに新しいMIを作って全パラメータを詰める方式は、多数のインスタンスを実行時に毎回作っても、問題なく動きました（[MeshSlicingWithMaterialClip](MeshSlicingWithMaterialClip.md)）。

割り当て済みのインスタンスのvarを後から書き換えた場合も、実行時エラーにはならず、見た目に反映されました（空の球の色を昼、夕方、夜と切り替えました）。ただ、7には同じインスタンスを書き換えても変わらなかった記録があります。この食い違いは、まだ解決していません。

もう1つ、entityの位置がプレイヤーから遠いと、実行中のマテリアルの差し替えや値の書き換えが画面に出ません。レベルに置いた巨大な球の基準点が数百m以上離れていると、アセットの既定値のまま描かれ続けました。位置の書き直し、1 cmの移動、meshのDisable → Enable、`OnBeginSimulation`での差し替えでは直りませんでした。基準点をプレイヤーの近くへ大きく動かすと出て、元の位置に戻しても出たままでした。原因は距離による複製の打ち切りかWorld Partitionの読み込みだと推測しています。空の球のように見た目が位置に依存しないモノは、基準点を定期的にプレイヤーの近くへ動かしましょう。

エディターで口に入れたアセットを、`M_X[Mesh.Slot]`のようなキャストで実行中に取り出すことはできませんでした（汎用のmaterial扱いになります）。値を書くなら`M_X{}`を作って入れます。

ほかに知っておくと助かる点です。

- `bIsSky`（Is Sky）は大気の遠近（aerial perspective）を外すだけで、高さの霧はかかったままです（UEのリファレンス）。遠い面が霧で白むのは防げません。
- `color`のベクトルパラメータで、負の値や1を超える値がそのまま届くかは未検証です（ビルドと実行は通りました）。座標のように符号のある値は、スカラーで渡すのが確実です。
- MPC（Material Parameter Collection）をVerseから書くAPIはありません。作成はMCPでできます。

### 3. 塗り直しは全パラメータを詰め直す

新しいインスタンスに丸ごと差し替えるので、色だけ変えたい場合も、不透明度・フェード高さ・発光・脈動周期などを元から読み直して設定します。元に戻すときは元のPaint処理を呼びます。メッシュの種類の違いを吸収するPaint拡張メソッドを1つ用意しておくと楽です。

### 4. 毎フレーム書かない。時間変化はマテリアル / Niagara側で

Verseからは開始の合図と目標値だけを送ります。点滅やフェード、近づくと明るくなるといった変化は、マテリアル側（Time、カメラ位置）で完結させます。演出用のentityは、開始時にプールして使い回します。

```verse
# 断片（MI_Counter / SM_Counter はアセットリフレクションで生成される型）
# 前回書いた値を覚えておき、違うときだけ書く。Digit は 0〜9、10 = 非表示（5）
counter_display := class:
    var LastDigit:?int = false

    ShowDigit(Mesh:SM_Counter, Digit:int):void =
        if (LastDigit = option{Digit}):
            return
        Mat := MI_Counter{}
        set Mat.Digit = Digit * 1.0
        set Mesh.Body = Mat
        set LastDigit = option{Digit}
```

カウントダウンの桁のように毎秒更新する場合も、前回書いた値を覚えておき、違うときだけ書きます。というのも、メッシュの`Visible`やマテリアルのパラメータは複製されるプロパティだからです。同じ値でも毎秒書くと「桁数 × 秒」で積み上がります（[02_SceneGraphDesign/RealTimeClockAndSchedule](../02_SceneGraphDesign/RealTimeClockAndSchedule.md)）。

マテリアルのパラメータは単精度です。エポック秒（約1.8e9）をそのまま渡すと128秒くらいの刻みに丸められるので、桁の値や残り秒のような小さい値にしてから渡しましょう。これは単精度の一般論で、UEFNでは実測していません。毎フレーム書くとカクつくという点も、推測で未検証です。

### 5. 数字表示

価格や桁の表示は、桁ごとのDigitパラメータを持つマテリアルにします。値は0〜9で、10は非表示です。使わない上位の桁には10を入れます（書き込みの形は4のコードです）。

### 6. UEFNマテリアルの制約

- Customノードは使えません。one-hotの重みとの内積で、同じ選択を組みます。
- Additiveでは黒い縁を表現できません。
- ワールド座標で帯を作ると、拡大しても帯の幅が変わりません。
- `/Engine/EngineResources/*`などエンジンのアセットを参照したマテリアルは、検証でinvalidになります（`FortValidator_FortExposedAssets` / `AssetReferenceRestrictions`）。白テクスチャなどは、自分でPNGを取り込んで使いましょう。
- Pythonでノードを全部消して組み直すと、保存後も削除前の参照が残り、パラメータ数が増えていることがあります。参照エラーが消えないときは新しいアセットで作り直し、MIの親を付け替えて古いアセットを消します。

`TwoSidedSign`・`CameraPositionWS`・`CameraVectorWS`・`VertexNormalWS`・`TransformPosition`（World ↔ Local）・`Transform`（ベクトル）・`ShadowReplace`は使えて、プレイテストでも描画されました。

`ObjectPositionWS`は、ピボットではなくメッシュの範囲（bounds）の中心を返しました。底の中心が原点で高さ100 cmのメッシュだと、`ObjectPositionWS + (0,0,50)`を中心にすると50 cm上にずれます。原点からの位置が要るときは、`TransformPosition`（Local → World）にプレハブ内の座標（例`(0,0,50)`）を入れてあげます。

板をカメラに向けるビルボードは、WPOだけで作れます。まず、シェーダーのずらしを除いた頂点の位置（`WorldPosition`の`WorldPositionShaderOffset = WPT_ExcludeAllShaderOffsets`）を`TransformPosition`（World → Local）で戻して、板の上の座標(u, v)を出します。次に、右 = normalize(cross(V, 上))、上' = cross(右, V)（Vは中心からカメラへの向き）で置き直し、その位置と元の位置の差をWPOにします。画素側でも同じ(u, v)が出るので、UVの無いメッシュでもテクスチャのUVに使えます。

WPOでは、メッシュの中にたたんだ形を入れておき、一瞬だけ伸ばすこともできます（とげや突起のグリッチなど）。中心に細い錐を何本も入れ、中心からの距離で根元と見分けて、先の頂点だけを外へ動かします。タイミングは`ObjectPositionWS`から作る乱数と時刻で決めれば、Verseも実行中のentityも要りません。当たり判定は単純な箱のままにできます。

箱の表面を外向きにだけふくらませる、凸凹のグリッチも作れます。各面を細かく分けた箱（例10 × 10）を用意し、頂点を中心から外の向きに、sinの積の和の正の部分で動かします。量が世界の位置だけで決まるので、面の境目の頂点もそろって動き、割れ目ができません。WPOでは法線が変わらず陰影で凸凹が見えないため、輪郭が動く大きさ（箱の半分くらいの幅・高さ）にして、ふくらんだ所を少し光らせます。軸を斜めに混ぜないと、格子の水玉模様に見えます。

平面クリップ（Masked + Opacity Mask）と裏面の塗りで、メッシュを切ったように見せる方法は[MeshSlicingWithMaterialClip](MeshSlicingWithMaterialClip.md)にまとめています。

レベルを大きく移動した場合は、ワールド座標の定数（中心座標など）を持つマテリアルや、露出・ポストプロセスボリュームも追従させてください。移動後に真っ暗になった、ポストプロセスが一部効かない、という事例があるので、移動のチェックリストに入れておきましょう。

### 7. creative_propのマテリアルをVerseで替える（v43.10）

```verse
# 断片（MI_Body はアセットリフレクションで生成される型）
# 変わるたびに新しく作って当てる（同じインスタンスの書き換えでは変わらなかった）
ApplyFill(Prop:creative_prop, Fill:float, Slot:int):void =
    Mat := MI_Body{}
    set Mat.Fill = Fill          # 実行時に作ったインスタンスにはアセットの値が入らない。使う値は全部入れる（3）
    Prop.SetMaterial(Mat, ?Index := Slot)
```

propのマテリアルを、値が変わるたびに新しく作って当てるコードです。同じインスタンスの値を書き換えて`SetMaterial`し直しても、ゲームでは変わりませんでした。エディタのレンダーでは出ていたので、気づくのが遅れやすいです。

2の「後から書き換えても反映された」話は、mesh_componentの枠への代入で、v43.00のものです。経路の違いか版の違いかは分かっていないので、どちらでも動く「変わるたびに新しく作る」を基本にしてください。

`creative_prop.SetMaterial(Material, ?Index)`が届くのは、propの一番上のメッシュのマテリアル枠だけです。部位ごとに変えたい場合は、メッシュを1つに統合してマテリアル枠を分けます。

作り直しは軽くありません。短時間に何十回も作り直した時間は、カクつきと重なりました（因果は体感だけで、確かめていません）。段数を減らす、変わったときだけ作る、要る物だけ作る、を意識します。毎フレーム変わる表示は、UIのゲージかマテリアル側の時間変化に寄せましょう（4）。

WPOで羽ばたきなどを動かすときは、propのBPと配置済みのpropの両方で、メッシュコンポーネントの`evaluate_world_position_offset`をオンにします。オフでは動きませんでした。マテリアル側は`always_evaluate_world_position_offset`です。速さをVerseから変える場合、位相を「速さ × 経過時間」で出すと、変えた瞬間に位置が飛ぶので、位相は積算してください。

発光が白っぽく見えるのは、強さが高すぎて全成分が飽和するためです。強さを下げて、光らせるときだけ彩度を上げると色が出ました。HUDなどに使う元の色は変えません。

多くのアセットで共有するマテリアルに機能を足すと、全部が重くなります。足す前に参照数を調べて専用のマテリアルに分け、命令数が増えるのを1種だけにしましょう。重さはMCPの`MaterialCostTools`（`GetCost`、全体は`GetGraph`）で測ります。`GetGraph`の引数は`materialOrFunction: {refPath}`で、パスはプロジェクトのマウント`/<プラグインID>/...`です。

レベルに置いたpropの、配置ごとのマテリアル上書きはゲームで効きません（[04_Gameplay_Platform/CreativePropAssetsAndSpawn](../04_Gameplay_Platform/CreativePropAssetsAndSpawn.md)）。

#### 使用例: 状態が変わったときだけ差し替える

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

lamp_state := enum:
    Idle
    Warning

# 状態が変わったときだけ、creative_prop のマテリアルを差し替える
prop_material_device := class(creative_device):
    @editable
    Lamp:creative_prop = creative_prop{}

    @editable
    ToggleButton:button_device = button_device{}

    @editable
    IdleMaterial:material

    @editable
    WarningMaterial:material

    var State:lamp_state = lamp_state.Idle

    OnBegin<override>()<suspends>:void =
        Lamp.SetMaterial(IdleMaterial)
        Subscription := ToggleButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            Subscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        case (State):
            lamp_state.Idle => ChangeState(lamp_state.Warning)
            lamp_state.Warning => ChangeState(lamp_state.Idle)

    ChangeState(NewState:lamp_state):void =
        if (NewState <> State):
            set State = NewState
            case (NewState):
                lamp_state.Idle => Lamp.SetMaterial(IdleMaterial)
                lamp_state.Warning => Lamp.SetMaterial(WarningMaterial)
```

生成されるMIのクラスを使わず、`@editable`で受けたマテリアルを`creative_prop.SetMaterial`で当てる例です。今の状態を覚えておき、違うときだけ書き換えます。見た目の変化はUEFNで確かめていません。

### 8. パラメータをシーケンスで打つ（MPC）と、MCPでのマテリアル生成の癖

ポストプロセスのパラメータをシーケンスで打つ場合は、MPCに置き換えてMPCトラックにキーを打ちます（手順は[PostProcessAndScreenEffects](PostProcessAndScreenEffects.md)）。UMGのマテリアルでも、MIの静的スイッチ（MPCを使う）がfalseだと、MPCの値を読みません。

MCPでの生成には次の癖があります。

- `MaterialToolset`で式を足してつなぐとき、接続元の出力名が""で失敗することがあります（例: Subtract → ComponentMask）。ノードの出力名と入力名を確認して、別の方法で組み直します。`Recompile`にも引数`materialOrFunction`が必要です。
- `CaptureAssetImage`のサムネイルは、本物のレンダとは限りません（テクスチャが素のまま出ました）。`GetStatistics`でコンパイルを確認して、render targetに描いて書き出します。floatのrender targetはEXRになって読めないので、8bitにしてください。
- UMGのVerseフィールドにcolorやmaterial型を足すと、ウィジェットを作る所で初期値が無いため3600になります。作る所で初期化してください。アイコンはmaterialのテクスチャパラメータにすると、円形クリップもmaterial側でできます。

空や板などの自発光の暗さと、Blend_Overlayのクランプは[LightingAndNonLumen](LightingAndNonLumen.md)を見てください。

### 9. パラメータ名・既製マテリアルの流用・リプレイ

この節は2024〜2026年の公開情報がもとで、まだ確かめていません。

パラメータ名は、Verseの識別子に使える英数字とアンダースコアにして、空白や記号は入れないでください。使えない名前のパラメータは、生成クラス（Assetsのdigest）に出てきません。書きたいパラメータが見つからないときは、まず名前を疑ってみましょう。

既製デバイスの見た目を、自分の板に使うこともできます。デバイスの詳細でStaticMeshComponentのマテリアルを開き、Parentをコピーして、自作のマテリアルインスタンスのParentに貼ります。デバイス自体には貼れないので、Planeなどのメッシュに使います。参照の検証に通るかは先に確かめてください（6）。

ビューポートでprop（小道具）のマテリアルを変えた場合、リプレイで時間を飛ばすと既定の見た目に戻りました。static meshでは戻りませんでした。リプレイで撮るモノは、アセットの側で見た目を決めておきましょう（配置ごとの上書きはゲームでも効きません。7）。

### 10. 物の位置を材質に渡して、面を反応させる

床や水面を、近くの物に反応させたいときの方法です。材質に`Obj0X`・`Obj0Y`・`Obj0R`・`Obj0Stir`のような番号付きのスカラーを物の数だけ用意し、画素ごとに距離を計算します。座標は負になるので、色のパラメータは使いません。

座標は、面の中心から測ったcmで渡します。材質のYは右が正なので、VerseのLeftは符号を反転してあげます。Verse側は番号ごとに別の名前の変数になるため、`case`で書き分けます。物も跡も無い間は書きません（4）。

動いた跡は、一定の距離ごとに置いた点（例は90 cmおきに10点）と、その新しさ（1 → 0）を渡します。古い点ほど広く暗く描くと、広がって消える跡になります。読む座標を物の側へずらすと、模様が外へ押し出されて、逃げたように見えます。

## やりがちな失敗

- `@editable`の`material`には、名前でパラメータを書けません。
- 共有のMIは書き換えないでください。
- 色だけ入れた新しいインスタンスに差し替えると、他のパラメータが既定値に戻ります。

## 確認したこと
- 片側だけ確認（v43.00実機）: 2の毎回作る方式、後からの書き換えの反映、遠いentityで反映されないこと、`M_X[Mesh.Slot]`のキャストの失敗。
- 要確認: 2の「後から書き換えても反映された」と7の「変わらなかった」の食い違い。
- 片側だけ確認（v43.00エディタ）: 6のエンジンアセット参照と、Pythonでの組み直し。
- 確認済み（v43.00。エディタと実機）: 6の使えるノードの一覧。
- 片側だけ確認（v43.00実機）: 6の`ObjectPositionWS`と、WPOの3つの方法。
- 片側だけ確認（v43.10）: 7の内容（`SetMaterial`の届く範囲はエディタ、書き換えが反映されないことと発光の色は実機）。
- 片側だけ確認（v43.10エディタ）: 7のWPOのオン設定（直した後の見え方は未確認）と、命令数の測り方。
- 片側だけ確認（v43.12エディタ）: 8のシーケンスとMCPの内容。
- 未検証: 9の内容（2024〜2026年の公開情報）。
- 片側だけ確認（v44.00）: 10の方法（材質はエディタ、Verseはビルドまで）。

## 関連
- [MeshSlicingWithMaterialClip](MeshSlicingWithMaterialClip.md)
- [LightingAndNonLumen](LightingAndNonLumen.md)
- [NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)
- [PostProcessAndScreenEffects](PostProcessAndScreenEffects.md)
