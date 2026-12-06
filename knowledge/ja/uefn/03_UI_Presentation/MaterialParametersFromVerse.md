# Verse からマテリアルのパラメータを書く（アセットリフレクションと MI の具象クラス）

> 要約: Verse からメッシュの色・発光・数字表示などマテリアルパラメータを変えるときは、アセットリフレクションで生成される MI（マテリアルインスタンス）の具象クラスを `MI_X{}` で作り、var にパラメータを書いてメッシュの素材スロットに入れる。`@editable` の汎用 `material` 型には名前で書けない。共有インスタンスを書き換えない。毎フレームは書かず、時間変化はマテリアル / Niagara 側に任せる。UEFN マテリアルの制約も含む。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（実機・エディタでの記録。各項目に版を併記）

## 問題 / 背景
- `@editable` の汎用 `material` 型では、パラメータ名で書き込めない（UE5 の DMI のような文字列指定は、v43.00 時点では無い）。
- 共有インスタンスを書き換えると、同じインスタンスを使う全部の見た目が変わる。
- Verse はサーバーで動き `<predicts>` が使えないため、毎フレームの書き込みは滑らかに見えない可能性がある。

## 解決策

### 1. アセットリフレクションを有効にし、アセット用モジュールを宣言する
- `.uplugin` で `EnableVerseAssetReflection: true`。
- アセット用のモジュール宣言ファイルで `Material` / `Mesh` / `UI` / `VFX` などの public モジュールに分類し、`using` で参照する。
- メッシュは component として entity に足せる（`SM_X{Entity := E}`）。`Collidable` / `Queryable` を false にすれば、当たらない目印になる。
- 未検証（v43 以降で変わった可能性）: 43.00 で「リフレクトされたアセットを持つモジュールがプロジェクト全体から見える」ようになった（名前が衝突したら修飾子を付ける / using を見直す）。Verse マテリアルの継承に伴い、修飾付きメンバーアクセスが unknown member になる、同名の拡張メソッドが衝突する、といった場合がある。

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
- **M（親マテリアル）ではなく MI の具象クラス**を生成する。M を生成すると、MI で上書きした見た目が失われる。
- 受信が `OnBeginSimulation` より早くても、先に MI へ書いておけば、割り当て時に反映される。
- 生成クラスの型（digest の宣言）: スカラー → `var X:float`、ベクトル → `var X:color`、テクスチャ → `var X:texture`（**`@editable` にならない**。Verse から別のテクスチャを入れる手段は見つかっていない）。MI の生成クラスは親 M のクラスを継承し、自分の var は持たない（パラメータは M の側に出る）。
- 新しい MI を作って全パラメータを詰め、ピースごとに素材スロットへ入れる方式は、実行時に毎回作っても問題なく動いた（多数のインスタンス。片側だけ確認（v43.00 実機）、[MeshSlicingWithMaterialClip](MeshSlicingWithMaterialClip.md)）。
- 割り当て済みのインスタンスの var を後から書き換えても、実行時エラーにはならず、見た目にも反映された（空の球の色を昼 → 夕方 → 夜と切り替え。片側だけ確認（v43.00 実機））。要確認: 節7 の「同じインスタンスの値を書き換えて `SetMaterial` し直しても変わらなかった」（v43.10）と食い違う。
- **entity の位置がプレイヤーから遠いと、実行中のマテリアルの差し替え・値の書き換えが画面に出ない**（片側だけ確認（v43.00 実機））。レベルに置いた巨大な球の基準点がプレイヤーから数百 m 以上離れていると、アセットの既定値のまま描かれ続けた。同じ位置の書き直し・1 cm の移動・mesh の Disable → Enable・`OnBeginSimulation` での差し替えでは直らず、基準点をプレイヤーの近くへ大きく動かすと出た（その後に元の位置へ戻しても出たまま）。原因は未確認（距離による複製の打ち切りか、World Partition の読み込みと推測）。対策: 見た目が位置に依存しないもの（空の球など）は、基準点をプレイヤーの近くへ定期的に動かす。
- 生成マテリアル型で `M_X[Mesh.Slot]` のように、エディターで口に入れたアセットを実行中に取り出すキャストは失敗した（汎用の material 扱い。片側だけ確認（v43.00 実機））。値を書くなら `M_X{}` を作って入れる。
- マテリアルの `bIsSky`（Is Sky）は、大気の遠近（aerial perspective）を外すだけで、高さの霧はかかったまま（UE のリファレンス）。遠い面が霧で白むのを防ぐ設定ではない。
- ベクトルパラメータ（`color`）で負の値や 1 を超える値が丸められずに届くかは未検証（ビルドと実行は通った）。座標など符号のある値は、スカラーで渡す方が確実。
- MPC（Material Parameter Collection）を Verse から書く API は無い（v43.00 の digest。作成は MCP でできる）。

### 3. 塗り直しは全パラメータを詰め直す
- 新しいインスタンスに丸ごと差し替える方式なので、色だけ変えたい場合も、他のパラメータ（不透明度・フェード高さ・発光・脈動周期など）を元から読み直して設定する。
- 元に戻すときは、元の Paint 処理を呼ぶ。メッシュの種類違いに対応する Paint 拡張メソッドを 1 つ用意する。

### 4. 毎フレーム書かない。時間変化はマテリアル / Niagara 側で
- Verse は「開始の合図」と目標値だけ送り、時間に沿った変化（点滅・フェード・近づくと明るくなる等）はマテリアル側（Time、カメラ位置）で完結させる。
- 演出用 entity は、開始時にプールして使い回す。
- 毎秒の更新（カウントダウンの桁など）でも、**前回書いた値を覚えておき、違うときだけ書く**。メッシュの `Visible` やマテリアルのパラメータは複製されるプロパティなので、値が同じでも毎秒書くと「桁数 × 秒」で積み上がる（[02_SceneGraphDesign/RealTimeClockAndSchedule](../02_SceneGraphDesign/RealTimeClockAndSchedule.md)）。
- マテリアルのパラメータは**単精度**。エポック秒（約 1.8e9）をそのまま渡すと、128 秒くらいの刻みに丸められる。桁の値・残り秒など小さい派生値にしてから渡す（未検証: 単精度の一般論。UEFN で実測していない）。
- 未検証: 毎フレーム書き込みのカクつきは推測。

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

### 5. 数字表示
- 価格や桁の表示は、桁ごとの Digit パラメータ（0〜9、**10 = 非表示**）を持つマテリアルにし、使わない上位桁に 10 を入れる（4 の断片が書き込みの形）。

### 6. UEFN マテリアルの制約
- Custom ノードは使えない。one-hot の重みとの内積で、同じ選択を組む。
- Additive では黒い縁を表現できない。
- ワールド座標で帯を作れば、拡大しても帯の幅が変わらない。
- `/Engine/EngineResources/*` などエンジンのアセットを参照したマテリアルは、検証で invalid になる（`FortValidator_FortExposedAssets` / `AssetReferenceRestrictions`）。白テクスチャなどは、自分で PNG を取り込んで使う（片側だけ確認（v43.00 エディタ））。
- Python でマテリアルのノードを全部消して組み直すと、保存後も削除前の参照が残る（パラメータ数も増えていた）ことがある。参照エラーが消えないときは**新しいアセットで作り直し**、MI の親を付け替えて古いアセットを消す（片側だけ確認（v43.00 エディタ））。
- `TwoSidedSign`・`CameraPositionWS`・`CameraVectorWS`・`VertexNormalWS`・`TransformPosition`（World ↔ Local）・`Transform`（ベクトル）・`ShadowReplace` は UEFN のマテリアルで使え、プレイテストでも描画された（確認済み（v43.00。エディタと実機））。
- `ObjectPositionWS` は、メッシュの原点（ピボット）ではなく、**メッシュの範囲（bounds）の中心**を返した。底の中心が原点で高さ 100 cm のメッシュで `ObjectPositionWS + (0,0,50)` を中心にすると、50 cm 上にずれた。原点からの位置が要るときは、`TransformPosition`（Local → World）にプレハブの中の座標（例 `(0,0,50)`）を入れる（片側だけ確認（v43.00 実機））。
- **板をカメラに向ける（ビルボード）を WPO だけで作れる**: 頂点の、シェーダーのずらしを除いた位置（`WorldPosition` の `WorldPositionShaderOffset = WPT_ExcludeAllShaderOffsets`）を `TransformPosition`（World → Local）で戻して板の上の座標 (u, v) を出し、右 = normalize(cross(V, 上))・上' = cross(右, V)（V = 中心 → カメラ）で置き直した位置 − 元の位置を WPO にする。画素側でも同じ (u, v) が出るので、テクスチャの UV にそのまま使える（UV の無いメッシュでよい）（片側だけ確認（v43.00 実機））。
- **メッシュの中に「たたんだ形」を入れておき、WPO で一瞬だけ伸ばす**（とげ・突起のグリッチなど）: 中心に細い錐を何本も入れ、先の頂点（中心からの距離で根元と見分ける）だけを外へ動かす。タイミングは `ObjectPositionWS` から作る乱数と時刻だけで決めれば、Verse も実行中の entity も要らない。当たり判定は単純な箱のままにできる（片側だけ確認（v43.00 実機））。
- **箱の表面を外向きにだけふくらませる（凸凹のグリッチ）**: 各面を細かく分けた箱（例 10 × 10）にし、頂点を「中心から外」の向きに、世界の位置だけで決める量（sin の積の和の正のところ）だけ動かす。量が位置だけで決まるので、面ごとに分かれた境目の頂点もそろって動き、割れ目ができない。WPO では法線が変わらず陰影で凸凹が見えないので、**輪郭が動く大きさ（箱の半分くらいの幅・高さ）**にし、ふくらんだところを少し光らせる。軸を斜めに混ぜないと、格子の水玉模様に見える（片側だけ確認（v43.00 実機））。
- 平面クリップ（Masked + Opacity Mask）と裏面の塗りでメッシュを切ったように見せる方法は [MeshSlicingWithMaterialClip](MeshSlicingWithMaterialClip.md)。
- ワールド座標の定数（中心座標など）を持つマテリアルや、露出 / ポストプロセスボリュームは、**レベルを大きく移動したら追従させる**（移動後に真っ暗・ポストプロセスが一部効かない事例）。移動のチェックリストに入れる。

### 7. creative_prop のマテリアルを Verse で替える（v43.10）
- `creative_prop.SetMaterial(Material, ?Index)` が届くのは、prop の**一番上のメッシュ**のマテリアル枠だけ。部位ごとに変えたいなら、メッシュを 1 つに統合してマテリアル枠を分ける（片側だけ確認（v43.10 エディタ））。
- **同じインスタンスの値を書き換えて `SetMaterial` し直しても、ゲームでは変わらなかった**。値が変わるたびに新しいインスタンス（`MI_X{}`）を作り、全パラメータを詰めて当てると出た（片側だけ確認（v43.10 実機）。エディタのレンダーでは出ていたので気付くのが遅れた）。要確認: 2 の「割り当て済みのインスタンスの var を書き換えると反映された」（mesh_component の枠への代入、v43.00）と食い違う。経路（mesh_component の枠 / `creative_prop.SetMaterial`）の違いか、版の違いかは未確認。どちらでも動く「変わるたびに新しく作る」を既定にする。

```verse
# 断片（MI_Body はアセットリフレクションで生成される型）
# 変わるたびに新しく作って当てる（同じインスタンスの書き換えでは変わらなかった）
ApplyFill(Prop:creative_prop, Fill:float, Slot:int):void =
    Mat := MI_Body{}
    set Mat.Fill = Fill          # 実行時に作ったインスタンスにはアセットの値が入らない。使う値は全部入れる（3）
    Prop.SetMaterial(Mat, ?Index := Slot)
```
- 作り直しは軽くない。短時間に何十回も作り直したところ、カクつきの時間と重なった（未検証: 因果は体感だけ）。段数を減らす・変わったときだけ・要る物だけ作る。毎フレーム変わる表示は、UI のゲージかマテリアル側の時間変化に寄せる（4）。
- WPO（頂点の移動）で羽ばたきなどを動かすときは、prop の BP と**配置済みの prop** のメッシュコンポーネントで `evaluate_world_position_offset` をオンにする（オフで動かなかった。片側だけ確認（v43.10 エディタ。直した後の見え方は未確認））。マテリアル側は `always_evaluate_world_position_offset`。速さを Verse から変えるとき、位相を「速さ × 経過時間」で出すと、速さを変えた瞬間に位置が飛ぶ（位相を積算する）。
- 発光が白っぽく見えるのは、強さが高すぎて全成分が飽和するため。強さを下げ、光らせるときだけ色の彩度を上げると色が出た（片側だけ確認（v43.10 実機））。HUD などに使う元の色は変えない。
- 多くのアセットが共有するマテリアルに機能を足すと、全部が重くなる。足す前に参照数を調べ、専用のマテリアルに分ける（命令数の増加を 1 種だけに留める）。重さは MCP の `MaterialCostTools`（`GetCost`、全体は `GetGraph`。`GetGraph` の引数は `materialOrFunction: {refPath}` で、パスはプロジェクトのマウント `/<プラグインID>/...`）で測る（片側だけ確認（v43.10 エディタ））。
- レベルに置いた prop の配置ごとのマテリアル上書きは、ゲームで効かない（[04_Gameplay_Platform/CreativePropAssetsAndSpawn](../04_Gameplay_Platform/CreativePropAssetsAndSpawn.md)）。

### 8. パラメータをシーケンスで打つ（MPC）と、MCP でのマテリアル生成の癖（片側だけ確認（v43.12 エディタ））
- ポストプロセスのパラメータをシーケンスで打つ手順は [PostProcessAndScreenEffects](PostProcessAndScreenEffects.md)（MPC に置き換え、MPC トラックにキーを打つ）。UMG のマテリアルでも、MI の静的スイッチ（MPC を使う）が false だと、MPC の値を読まない。
- `MaterialToolset` で式を足して接続するとき、接続元の出力名が "" で失敗することがある（例: Subtract → ComponentMask）。ノードの出力名・入力名を確認して別の方法で組み直す。`Recompile` も引数 `materialOrFunction` が必要。
- `CaptureAssetImage` のサムネイルは、本物のレンダとは限らない（テクスチャが素のまま出た）。`GetStatistics` でコンパイルを確認し、render target に描いて書き出す。float の render target は EXR になり読めないので 8bit にする。
- UMG の Verse フィールドに color / material 型を足すと、ウィジェットを構築する箇所で初期値が無いため 3600 になる。構築箇所で初期化する。アイコンは material のテクスチャパラメータにすると、円形クリップも material 側でできる。
- 空・板などの自発光の暗さと Blend_Overlay のクランプは [LightingAndNonLumen](LightingAndNonLumen.md)。

## アンチパターン
- `@editable` の `material` に、名前でパラメータを書こうとする。
- 共有の MI を書き換える。
- 色だけ入れた新インスタンスで差し替え、他のパラメータが既定値に戻る。

## 関連
- [MeshSlicingWithMaterialClip](MeshSlicingWithMaterialClip.md)
- [LightingAndNonLumen](LightingAndNonLumen.md)
- [NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)
- [PostProcessAndScreenEffects](PostProcessAndScreenEffects.md)
