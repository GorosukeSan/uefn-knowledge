# マテリアルの平面クリップでメッシュを疑似的に切る

> 要約: UEFN では（v43.00 時点で）頂点を実行時に作れないので、メッシュを「切った」ように見せるには、マテリアルで平面の片側を捨て（Masked + Opacity Mask）、両面描画の裏面を断面として塗る。切るたびにピースを実行時 entity で置き換えれば、何回でも切れて前の切り口も残る。当たり判定・物理は元のメッシュのまま。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（エディタのシーンキャプチャ・プレイテストでの記録。各項目に版を併記）

## 問題 / 背景
- Verse から頂点やメッシュを作る API は無い（v43.00 時点）。切断面を実際に作ることはできない。
- 当たり判定・物理・オーバーラップは、元のメッシュ全体のまま変えられない。
- UEFN のマテリアルでは Custom ノードが使えないので、平面の判定・断面の計算はすべて通常のノードで組む（[MaterialParametersFromVerse](MaterialParametersFromVerse.md)）。

## 解決策

### 1. 平面はメッシュのローカル座標で渡す（片側だけ確認（v43.00 実機））
- マテリアルに「原点（3 スカラー）・法線（3 スカラー）」を 1 組とした平面スロットを N 組持たせる（複数組で確認）。法線 0 のスロットは無効。`Dot(P - O, N) > 0` の側を Opacity Mask で捨てる。
- 画素の位置は `TransformPosition`（World → Local）でローカルにしてから判定する。ローカルなら、entity を動かしても切り口が付いてくる。ワールド座標の平面は、「物を動かさない消え方（スキャン・ワイプ）」向き。
- マテリアルの座標はエンジン軸（X = Forward、Y = −Left、Z = Up）。Verse の LUF から書くときは Left の符号を反転する。
- Verse から渡すには、MI の具象クラスを新しく作って全スロットを書き、メッシュの素材スロットに入れる（ピースごとに 1 インスタンス）。

```verse
# 断片（MI_Clip / SM_PieceA はアセットリフレクションで生成される型。Plane0OriginX などはマテリアルのパラメータ名の例）
# 呼び出し側: 切断のハンドラ。Mesh は切られるピースのメッシュ。LocalOrigin / LocalNormal は、ワールドの平面を
# ピースの transform の逆（Rotation.Invert()）でローカルにしたもの
ApplyPlane(Mesh:SM_PieceA, LocalOrigin:vector3, LocalNormal:vector3):void =
    Mat := MI_Clip{}
    set Mat.Plane0OriginX = LocalOrigin.X
    set Mat.Plane0OriginY = LocalOrigin.Y
    set Mat.Plane0OriginZ = LocalOrigin.Z
    set Mat.Plane0NormalX = LocalNormal.X
    set Mat.Plane0NormalY = LocalNormal.Y
    set Mat.Plane0NormalZ = LocalNormal.Z
    # ほかのスロットも書く: 法線を 0 にする（法線 0 のスロットは無効）
    set Mesh.Body = Mat
```

### 2. 切るたびにピースを 2 つの entity で置き換える（片側だけ確認（v43.00 実機））
1. ワールドの平面を、ピースの transform の逆でローカルへ（`Rotation.Invert()` を掛け、Scale で割る）。
2. 凸多面体（メッシュの外接箱の 6 面 ∩ これまでの切断面）の頂点を、「3 平面の交点のうち全平面の内側にあるもの」で列挙する。
3. 新しい平面の両側に頂点がなければ切らない（平面が形を横切っていない）。
4. 子 2 つの面リスト =「親の全切断面 + 新しい面（片方は向きを反転）」。**どの頂点も乗っていない面は形に効いていないので捨てる**。これでスロット数に収まる（繰り返し切っても 1 ピースの面は少数だった）。
5. 子 2 つを新しい entity として作り（同じメッシュ class + 新しい MI）、親を隠すか取り除く。
- 外接箱は大きめでもよい（間引きが甘くなるだけ）。メッシュの寸法から自動で取る手段は見つかっていない（手で書く）。
- 切るたびに entity とマテリアルインスタンスが増える。ピース数の上限を設ける。

### 3. 断面は裏面で塗る（片側だけ確認（v43.00 エディタ）。実機は撮影の解像度が低く、陰影の評価は未了）
- マテリアルを両面にし、裏面の画素を断面として塗る。**メッシュが閉じていることが前提**。
- 裏面の画素で、カメラ → 画素の線と各切断面の交点を求め、「線が入っていく面」のうち一番遠い交点を断面の点 `capP`、その面の法線を断面の法線とする。
- 2 回以上切ると、断面の下地になる奥の裏面が別の切断面で捨てられて穴になる。裏面は画素の位置ではなく、「`capP` が全切断面の内側か」で残す。
- それだけだとメッシュの外の裏面まで塗るので、メッシュの形の距離関数（円柱・球・トーラス・箱の和）で、`capP` がメッシュの中にあるときだけ塗る。形の種類と寸法はスカラーで渡し、one-hot で選ぶ。
- 「一番遠い交点」の初期値（番兵）に非常に大きな値を使うと、lerp での選択で精度が落ち、交点がずれて帯状の穴になった。**番兵は交点の範囲に見合った小さな値にする**。
- 断面は殻の影に入って暗く「くぼみ」に見えるので、BaseColor = 黒・Specular = 0 にしてシーンの光を受けず、固定の光方向と環境光で自前の陰影を付けて Emissive で出す。
- 影のパスではカメラ位置が光源側になり判定が狂うので、`ShadowReplace` で、影のパスは画素の位置だけの判定に切り替える。
- 表裏の判定は、頂点法線とカメラ方向の内積で行った（`TwoSidedSign` が実機で当てにならない疑いがあったため。未検証: `TwoSidedSign` が実機で使えないかは確かめていない）。
- メッシュの Nanite はオフにする（両面・マスクの裏面描画を確実にするため）。
- 断面の深度は奥の裏面のままなので、断面に他の物が刺さる・接地影が少しずれる。Pixel Depth Offset は手前に引けないので補正できない。
- 標準のマテリアル関数に「クリップ面の断面を埋める」ものは無い（距離関数・箱マスク・円柱の交差はある。v43.00 時点）。UEFN では `/Engine/` のアセット参照も検証エラーになるので、自前で組む。

### 4. メッシュの class ごとの分岐を 1 か所に集める（確認済み（v43.00。ビルドと実機））
- 取り込んだメッシュごとに `mesh_component` のサブクラス（`SM_X`、`<final>`）が生成され、素材スロットはその class の `var Body:material` になる。共通の型で素材スロットを書けないので、class ごとの分岐が要る。
- 置いてあるメッシュをキャストで判別し、同じ class を作り直す関数を 1 つ用意すれば、利用者はそこに 1 行足すだけで済む。キャスト（`SM_X[Comp]`）は生成メッシュ class に使えた。

```verse
# 断片（SM_PieceA / SM_PieceB / MI_Clip はアセットリフレクションで生成される型）
MakeSameMesh<internal>(Template:mesh_component, Owner:entity, Mat:MI_Clip):?mesh_component =
    if (SM_PieceA[Template]) then option{SM_PieceA{Entity := Owner, Body := Mat}}
    else if (SM_PieceB[Template]) then option{SM_PieceB{Entity := Owner, Body := Mat}}
    else false
```
- 開始時にレベルのメッシュを差し替えるときは、古いメッシュを `RemoveFromEntity()` してから新しいメッシュを `AddComponents` した（エディタ・MCP では 1 entity に mesh は 1 つ。[02_SceneGraphDesign/OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)）。
- 元のメッシュは、取り除かずに `Disable()` と当たりオフで隠しておくと、「元に戻す」が作れる。

### 5. 火花などの演出
- 色を変えないなら、`SpawnParticleSystem(アセット, 位置, ?Rotation := 法線に合わせた回転)` で足りる（片側だけ確認（v43.00 実機））。
- 色や数を Verse で変えるなら、生成された `particle_system_component` サブクラスの User パラメータを書いてから entity に付ける（[NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)）。

## アンチパターン
- 平面をワールド座標で渡したまま、ピースを動かす（切り口が置いていかれる）。
- 切断面を足し続け、効いていない面を捨てない（スロットがすぐ溢れる）。
- 断面を画素の位置だけで判定する（2 回目以降の切断で穴が出る）。
- 開いたメッシュ（裏面が無い板など）に使う。
- 断面をシーンの光で照らす（殻の影で暗いくぼみに見える）。

## 関連
- [MaterialParametersFromVerse](MaterialParametersFromVerse.md)
- [NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)
- [02_SceneGraphDesign/OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)
