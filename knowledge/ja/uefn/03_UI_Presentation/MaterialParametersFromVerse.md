# Verse からマテリアルのパラメータを書く（アセットリフレクションと MI の具象クラス）

> 要約: Verseからメッシュの色や発光、数字の表示を変えたいのに、`material`型では名前で書けなくて困るときの方法です。MIの具象クラスを作ってスロットに入れます。
> 対象: UEFN v43.00

## materialには名前で書けない

`@editable`の汎用`material`型は、パラメータ名を指定して書き込めません。UE5のDMIのような文字列指定は、v43.00の時点ではありません。

そこで、アセットリフレクションで生成されるMI（マテリアルインスタンス）の具象クラスを使います。`MI_X{}`で作ってvarにパラメータを書き、メッシュのマテリアルスロットに入れる形です。注意したいのは、共有インスタンスを書き換えると、同じインスタンスを使う全部の見た目が変わることです。また、Verseで書いた値はサーバーからレプリケートされて届くので、毎フレーム変わる動きはマテリアル側で作ります（4）。

## 使い方

### 1. アセットリフレクションを有効にし、アセット用モジュールを宣言する

まず`.uplugin`で`EnableVerseAssetReflection: true`にします。アセット用のモジュール宣言ファイルで`Material` / `Mesh` / `UI` / `VFX`などのpublicモジュールに分けて、`using`で参照します。

メッシュはcomponentとしてentityに足せます（`SM_X{Entity := E}`）。`Collidable`と`Queryable`をfalseにすれば、当たり判定の無い目印になります。

43.00では、アセットリフレクションで生成されたアセットを持つモジュールがプロジェクト全体から見えるようになりました。名前が衝突したら前にモジュール名を付けて書くか、usingを見直します。

### 2. 具象クラスを生成 → パラメータを書く → スロットに代入

```verse
# MI_Marker / SM_Marker はアセットリフレクションで生成される型
PaintMesh(E:entity, Tint:color, Glow:float):void =
    if (Mesh := E.GetComponent[SM_Marker]):
        Mat := MI_Marker{}           # 個体ごとに新規生成。共有インスタンスは書き換えない
        set Mat.Color = Tint
        set Mat.Glow = Glow          # 発光は 1 を超える値で光らせる
        set Mesh.Body = Mat
```

`MI_Marker{}`で新しいインスタンスを作り、色と発光の強さを書いて、メッシュのマテリアルスロットに入れています。生成するのはM（親マテリアル）ではなくMIの具象クラスです。Mを生成すると、MIで上書きした見た目が無くなってしまいます。

`OnBeginSimulation`より前にイベントを受け取っても、先にMIへ書いておけば、割り当てたときに反映されます。

生成クラスでは、スカラーは`var X:float`、ベクトルは`var X:color`、テクスチャは`var X:texture`になります。どれも`@editable`にはなりません。MIの生成クラスは親Mのクラスを継承していて、パラメータはMの側に出ます。

ピースごとに新しいMIを作って全パラメータを入れる方式は、多数のインスタンスを実行時に毎回作っても、問題なく動きました（[マテリアルの平面クリップでメッシュを疑似的に切る](MeshSlicingWithMaterialClip.md)）。

割り当て済みのインスタンスのvarを後から書き換えた場合も、実行時エラーにはならず、見た目に反映されます（v43.00のセッションで、空の球の色を昼、夕方、夜と切り替えたとき）。これは`mesh_component`のマテリアルスロットに入れた場合の話です。`creative_prop.SetMaterial`では、同じインスタンスを書き換えても変わりません（7）。

もう1つ、entityの位置がプレイヤーから遠いと、実行中のマテリアルの差し替えや値の書き換えが画面に出ません。v43.00のセッションでは、レベルに置いた巨大な球の基準点が約700 m離れていると、アセットのデフォルト値のまま描かれ続けました。位置の書き直し、1 cmの移動、meshのDisable → Enable、`OnBeginSimulation`での差し替えでは直りません。基準点をプレイヤーの近くへ大きく動かすと出て、元の位置に戻しても出たままでした。空の球のように見た目が位置に依存しないモノは、基準点を定期的にプレイヤーの近くへ動かしましょう。

エディタでスロットに入れたアセットを、`M_X[Mesh.Slot]`のようなキャストで実行中に取り出すことはできません（汎用のmaterial扱いになります）。値を書くなら`M_X{}`を作って入れます。

ほかに知っておくと助かる点です。

- `bIsSky`（Is Sky）は大気による遠景のかすみ（aerial perspective）を外すだけで、高さフォグはかかったままです（UEのリファレンス）。遠い面がフォグで白っぽくなるのは防げません。
- 座標のように符号のある値は、`color`のベクトルパラメータではなく、スカラーで渡します。
- MPC（Material Parameter Collection）をVerseから書くAPIはありません。作成はMCPでできます。

### 3. 塗り直しは全パラメータを入れ直す

新しいインスタンスに丸ごと差し替えるので、色だけ変えたい場合も、不透明度・フェード高さ・発光・点滅の周期などを元から読み直して設定します。元に戻すときは元のPaint処理を呼びます。どの種類のメッシュでも同じ呼び方で塗れる拡張メソッド（Paint）を1つ用意しておくと楽です。

### 4. 毎フレーム書かない。時間変化はマテリアル / Niagara側で

Verseからは開始の合図と目標値だけを送ります。点滅やフェード、近づくと明るくなるといった変化は、マテリアル側（Time、カメラ位置）で完結させます。演出用のentityは、開始時にプールして使い回します。

```verse
# MI_Counter / SM_Counter はアセットリフレクションで生成される型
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

カウントダウンの桁のように毎秒更新する場合も、前回書いた値を覚えておき、違うときだけ書きます。というのも、メッシュの`Visible`やマテリアルのパラメータはレプリケートされるプロパティだからです。同じ値でも毎秒書くと「桁数 × 秒」で積み上がります（[02_SceneGraphDesign/RealTimeClockAndSchedule](../02_SceneGraphDesign/RealTimeClockAndSchedule.md)）。

マテリアルのパラメータは単精度です。エポック秒（約1.8e9）をそのまま渡すと128秒くらいの刻みに丸められるので、桁の値や残り秒のような小さい値にしてから渡しましょう。

### 5. 数字表示

価格や桁の表示は、桁ごとのDigitパラメータを持つマテリアルにします。値は0〜9で、10は非表示です。使わない上位の桁には10を入れます（書き込みの形は4のコードです）。

### 6. UEFNマテリアルの制約

- Customノードは使えません。選びたい番号だけ1、ほかは0の重み（one-hot）を作り、値との内積を取れば、同じ選択を組めます。
- Additiveでは黒い縁を表現できません。
- ワールド座標で帯を作ると、拡大しても帯の幅が変わりません。
- `/Engine/EngineResources/*`などエンジンのアセットを参照したマテリアルは、検証でinvalidになります（`FortValidator_FortExposedAssets` / `AssetReferenceRestrictions`）。白テクスチャなどは、自分でPNGを取り込んで使いましょう。
- Pythonでノードを全部消して組み直すと、保存後も削除前の参照が残り、パラメータ数が増えていることがあります。参照エラーが消えないときは新しいアセットで作り直し、MIの親を付け替えて古いアセットを消します。

`TwoSidedSign`・`CameraPositionWS`・`CameraVectorWS`・`VertexNormalWS`・`TransformPosition`（World ↔ Local）・`Transform`（ベクトル）・`ShadowReplace`は使えて、プレイテストでも描画されます（v43.00）。

`ObjectPositionWS`は、ピボットではなくメッシュの範囲（bounds）の中心を返します。底の中心が原点で高さ100 cmのメッシュだと、`ObjectPositionWS + (0,0,50)`を中心にすると50 cm上にずれます。原点からの位置が要るときは、`TransformPosition`（Local → World）にプレハブ内の座標（例`(0,0,50)`）を入れてあげます。

板をカメラに向けるビルボードは、WPOだけで作れます。まず、シェーダーのずらしを除いた頂点の位置（`WorldPosition`の`WorldPositionShaderOffset = WPT_ExcludeAllShaderOffsets`）を`TransformPosition`（World → Local）で戻して、板の上の座標(u, v)を出します。次に、右 = normalize(cross(V, 上))、上' = cross(右, V)（Vは中心からカメラへの向き）で置き直し、その位置と元の位置の差をWPOにします。画素側でも同じ(u, v)が出るので、UVの無いメッシュでもテクスチャのUVに使えます。

WPOでは、メッシュの中にたたんだ形を入れておき、一瞬だけ伸ばすこともできます（とげや突起のグリッチなど）。中心に細い錐を何本も入れ、中心からの距離で根元と見分けて、先の頂点だけを外へ動かします。タイミングは`ObjectPositionWS`から作る乱数と時刻で決めれば、Verseも実行中のentityも要りません。当たり判定は単純な箱のままにできます。

箱の表面を外向きにだけふくらませる、凸凹のグリッチも作れます。各面を細かく分けた箱（例10 × 10）を用意し、頂点を中心から外の向きに、sinの積の和の正の部分で動かします。量がワールドの位置だけで決まるので、面の境目の頂点もそろって動き、割れ目ができません。WPOでは法線が変わらず陰影で凸凹が見えないため、輪郭が動く大きさ（箱の半分くらいの幅・高さ）にして、ふくらんだ所を少し光らせます。軸を斜めに混ぜないと、格子の水玉模様に見えます。

平面クリップ（Masked + Opacity Mask）と裏面の塗りで、メッシュを切ったように見せる方法は[マテリアルの平面クリップでメッシュを疑似的に切る](MeshSlicingWithMaterialClip.md)にまとめています。

レベルを大きく移動した場合は、ワールド座標の定数（中心座標など）を持つマテリアルや、露出・ポストプロセスボリュームも追従させてください。忘れると、移動後に真っ暗になったり、ポストプロセスが一部効かなくなったりします。

### 7. creative_propのマテリアルをVerseで替える（v43.10）

```verse
# MI_Body はアセットリフレクションで生成される型
# 変わるたびに新しく作って当てる（同じインスタンスの書き換えでは変わらなかった）
ApplyFill(Prop:creative_prop, Fill:float, Slot:int):void =
    Mat := MI_Body{}
    set Mat.Fill = Fill          # 実行時に作ったインスタンスにはアセットの値が入らない。使う値は全部入れる（3）
    Prop.SetMaterial(Mat, ?Index := Slot)
```

propのマテリアルを、値が変わるたびに新しく作って当てるコードです。同じインスタンスの値を書き換えて`SetMaterial`し直しても、ゲームでは変わりません（v43.10）。エディタのレンダーでは出るので、気づくのが遅れやすいです。

2の「後から書き換えても反映される」話は、`mesh_component`のマテリアルスロットへの代入の場合です。どちらの経路でも動く「変わるたびに新しく作る」を基本にしてください。

`creative_prop.SetMaterial(Material, ?Index)`で変えられるのは、propの一番上のメッシュのマテリアルスロットだけです。部位ごとに変えたい場合は、メッシュを1つに統合してマテリアルスロットを分けます。

作り直す回数は減らしておきましょう。段数を減らす、変わったときだけ作る、要る物だけ作る、を意識します。毎フレーム変わる表示は、UIのゲージかマテリアル側の時間変化に任せましょう（4）。

WPOで羽ばたきなどを動かすときは、propのBPと配置済みのpropの両方で、メッシュコンポーネントの`evaluate_world_position_offset`をオンにします。オフだと動きません。マテリアル側は`always_evaluate_world_position_offset`です。速さをVerseから変える場合、位相を「速さ × 経過時間」で出すと、変えた瞬間に位置が飛ぶので、位相は積算してください。

発光が白っぽく見えるのは、強さが高すぎて全成分が飽和するためです。強さを下げて、光らせるときだけ彩度を上げると色が出ます。HUDなどに使う元の色は変えません。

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
        ToggleButton.InteractedWithEvent.Subscribe(OnPressed)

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

生成されるMIのクラスを使わず、`@editable`で受けたマテリアルを`creative_prop.SetMaterial`で当てる例です。今の状態を覚えておき、違うときだけ書き換えます。

### 8. パラメータをシーケンスで変える方法（MPC）と、MCPでのマテリアル生成の注意点

ポストプロセスのパラメータをシーケンスで変える場合は、MPCに置き換えてMPCトラックにキーを打ちます（手順は[ポストプロセスと画面効果](PostProcessAndScreenEffects.md)）。UMGのマテリアルでも、MIのスタティックスイッチ（MPCを使う）がfalseだと、MPCの値を読みません。

MCPでの生成には次の注意点があります。

- `MaterialToolset`でノードを足してつなぐとき、接続元の出力名が""で失敗することがあります（例: Subtract → ComponentMask）。ノードの出力名と入力名を確認して、別の方法で組み直します。`Recompile`にも引数`materialOrFunction`が必要です。
- `CaptureAssetImage`のサムネイルは、実際の描画結果と同じとは限りません（テクスチャが素のまま出ました）。`GetStatistics`でコンパイルを確認して、render targetに描いて書き出します。floatのrender targetはEXRになって読めないので、8bitにしてください。
- UMGのVerseフィールドにcolorやmaterial型を足すと、ウィジェットを作る所で初期値が無いためコンパイルエラー（3600）になります。作る所で初期化してください。アイコンはmaterialのテクスチャパラメータにすると、円形クリップもmaterial側でできます。

空や板などの自発光の暗さと、Blend_Overlayのクランプは[ライティング・露出・画質別の出し分け](LightingAndNonLumen.md)を見てください。

### 9. パラメータ名・既製マテリアルの流用・リプレイ

マテリアルのパラメータは、生成クラス（`Assets.digest.verse`）の変数になります。パラメータ名は、Verseの識別子に使える英数字とアンダースコアにして、空白や記号は入れないでください。公式ドキュメントでも、Verseのコードで識別子としてエラーになる名前は、アセットやフォルダの名前でもエラーになりやすいと説明されています。書きたいパラメータが見つからないときは、まず名前を見直しましょう。

### 10. 物の位置をマテリアルに渡して、面を反応させる

床や水面を、近くの物に反応させたいときの方法です。マテリアルに`Obj0X`・`Obj0Y`・`Obj0R`・`Obj0Stir`のような番号付きのスカラーを物の数だけ用意し、画素ごとに距離を計算します。座標は負になるので、色のパラメータは使いません。

座標は、面の中心から測ったcmで渡します。マテリアルのYは右が正なので、VerseのLeftは符号を反転してあげます。Verse側は番号ごとに別の名前の変数になるため、`case`で書き分けます。物も跡も無い間は書きません（4）。

動いた跡は、一定の距離ごとに置いた点（例は90 cmおきに10点）と、その新しさ（1 → 0）を渡します。古い点ほど広く暗く描くと、広がって消える跡になります。読む座標を物の側へずらすと、模様が外へ押し出されて、逃げたように見えます。

## やりがちな失敗

- `@editable`の`material`には、名前でパラメータを書けません。
- 共有のMIは書き換えないでください。
- 色だけ入れた新しいインスタンスに差し替えると、他のパラメータがデフォルト値に戻ります。

## 関連
- [マテリアルの平面クリップでメッシュを疑似的に切る](MeshSlicingWithMaterialClip.md)
- [ライティング・露出・画質別の出し分け](LightingAndNonLumen.md)
- [Niagaraとキャラクター追従VFX](NiagaraAndCharacterVFX.md)
- [ポストプロセスと画面効果](PostProcessAndScreenEffects.md)
