# マテリアルの平面クリップでメッシュを疑似的に切る

> 要約: 物をスパッと切る表現をしたいのに、UEFNでは頂点を実行時に作れなくて困るときの方法です。マテリアルで平面の片側を捨てて、裏面を断面として塗ります。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（エディタのシーンキャプチャ・プレイテストでの記録。各項目に版を併記）

## 本当には切れないので、見た目で切る

v43.00の時点では、Verseから頂点やメッシュを作るAPIがありません。そこで、マテリアルで平面の片側を捨てて（Masked + Opacity Mask）、切れたように見せます。切るたびにピースを実行時entityで置き換えれば、何回でも切れて、前の切り口も残ります。

ただし、当たり判定・物理・オーバーラップは元のメッシュ全体のままです。また、UEFNのマテリアルではCustomノードが使えないので、平面の判定も断面の計算も通常のノードで組みます（[MaterialParametersFromVerse](MaterialParametersFromVerse.md)）。

## 作り方

### 1. 平面はメッシュのローカル座標で渡す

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

切断の平面を、新しいマテリアルインスタンスに書いてメッシュに入れるコードです。マテリアル側には「原点（3スカラー）・法線（3スカラー）」を1組とした平面スロットをN組持たせて、法線0のスロットは無効にします。`Dot(P - O, N) > 0`の側をOpacity Maskで捨てます。

判定は、画素の位置を`TransformPosition`（World → Local）でローカルにしてから行います。ローカルなら、entityを動かしても切り口が付いてきます。ワールド座標の平面は、物を動かさずに消すスキャンやワイプ向きです。

マテリアルの座標はエンジン軸（X = Forward、Y = −Left、Z = Up）です。VerseのLUFから書くときは、Leftの符号を反転してあげてください。MIはピースごとに1インスタンス作ります。

### 2. 切るたびにピースを2つのentityで置き換える

手順は次のとおりです。

1. ワールドの平面を、ピースのtransformの逆でローカルに直す（`Rotation.Invert()`を掛け、Scaleで割る）
2. 凸多面体（外接箱の6面とこれまでの切断面）の頂点を、3平面の交点のうち全平面の内側にあるモノとして列挙する
3. 新しい平面の両側に頂点がなければ、形を横切っていないので切らない
4. 子2つの面リストを「親の全切断面 + 新しい面（片方は向きを反転）」にする
5. 子2つを新しいentityとして作り（同じメッシュclass + 新しいMI）、親を隠すか取り除く

4では、どの頂点も乗っていない面は形に効いていないので捨てます。繰り返し切っても1ピースの面は少数だったので、これでスロット数に収まります。

外接箱は大きめでも大丈夫で、間引きが甘くなるだけです。メッシュの寸法を自動で取る手段は見つかっていないので、手で書きます。切るたびにentityとマテリアルインスタンスが増えるため、ピース数の上限を設けましょう。

#### 使用例: 切れるかを計算で確かめて2つに分ける

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# Dot(P - Origin, Normal) <= 0 の側を残す平面
cut_plane := struct<computes>:
    Origin:vector3
    Normal:vector3

Side(Plane:cut_plane, Point:vector3)<transacts>:float =
    DotProduct(Point - Plane.Origin, Plane.Normal)

# 呼ぶ側の例。成功したら、返った面リストごとにピースの entity を作る
slice_demo_component := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        Box := array:
            cut_plane{Origin := vector3{Forward := 50.0}, Normal := vector3{Forward := 1.0}}
            cut_plane{Origin := vector3{Forward := -50.0}, Normal := vector3{Forward := -1.0}}
            cut_plane{Origin := vector3{Left := 50.0}, Normal := vector3{Left := 1.0}}
            cut_plane{Origin := vector3{Left := -50.0}, Normal := vector3{Left := -1.0}}
            cut_plane{Origin := vector3{Up := 50.0}, Normal := vector3{Up := 1.0}}
            cut_plane{Origin := vector3{Up := -50.0}, Normal := vector3{Up := -1.0}}
        Middle := cut_plane{Origin := vector3{}, Normal := vector3{Up := 1.0}}
        if (Pieces := TrySplit[Box, Middle]):
            Print("{FindVertices(Pieces(0)).Length} / {FindVertices(Pieces(1)).Length}")

# 3 平面の交点。平行に近いときは失敗
Intersect(A:cut_plane, B:cut_plane, C:cut_plane)<decides><transacts>:vector3 =
    BC := CrossProduct(B.Normal, C.Normal)
    Determinant := DotProduct(A.Normal, BC)
    Abs(Determinant) > 0.0001
    CA := CrossProduct(C.Normal, A.Normal)
    AB := CrossProduct(A.Normal, B.Normal)
    Sum := BC * DotProduct(A.Origin, A.Normal) + CA * DotProduct(B.Origin, B.Normal) + AB * DotProduct(C.Origin, C.Normal)
    Sum * (1.0 / Determinant)

# 全平面の内側にある交点が、この形の頂点
FindVertices(Planes:[]cut_plane)<transacts>:[]vector3 =
    for:
        I -> A : Planes
        J -> B : Planes
        J > I
        K -> C : Planes
        K > J
        Vertex := Intersect[A, B, C]
        IsInside[Planes, Vertex]
    do:
        Vertex

IsInside(Planes:[]cut_plane, Point:vector3)<decides><transacts>:void =
    for (Plane : Planes):
        Side(Plane, Point) <= 0.001

# 新しい平面の両側に頂点があるときだけ、切る意味がある
CrossesShape(Vertices:[]vector3, Plane:cut_plane)<decides><transacts>:void =
    var HasFront:logic = false
    var HasBack:logic = false
    for (Vertex : Vertices):
        if (Side(Plane, Vertex) > 0.001):
            set HasFront = true
        else if (Side(Plane, Vertex) < -0.001):
            set HasBack = true
    HasFront?
    HasBack?

# 切った 2 つの形。片方は新しい平面の向きを反転する
TrySplit(Planes:[]cut_plane, Cut:cut_plane)<decides><transacts>:tuple([]cut_plane, []cut_plane) =
    CrossesShape[FindVertices(Planes), Cut]
    Flipped := cut_plane{Origin := Cut.Origin, Normal := Cut.Normal * -1.0}
    (Planes + array{Cut}, Planes + array{Flipped})
```

手順の2〜4を、メッシュに依存しない計算だけにした例です。形を面のリストで持ち、平面が形を横切るときだけ`TrySplit`が成功します。形に効かなくなった面を捨てる処理は省いています。箱を真ん中で切る呼び出し例では、頂点が両側とも8個になる想定です（実行はしていません）。

### 3. 断面は裏面で塗る

マテリアルを両面にして、裏面の画素を断面として塗ります。メッシュが閉じていることが前提です。

裏面の画素では、カメラから画素への線と各切断面の交点を求めます。線が入っていく面のうち一番遠い交点を断面の点`capP`、その面の法線を断面の法線にします。

2回以上切ると、断面の下地になる奥の裏面が別の切断面で捨てられて、穴になります。そこで裏面は画素の位置ではなく、`capP`が全切断面の内側にあるかで残します。それだけだとメッシュの外の裏面まで塗るので、メッシュの形の距離関数（円柱・球・トーラス・箱の和）で、`capP`が中にあるときだけ塗ります。形の種類と寸法はスカラーで渡し、one-hotで選びます。

一番遠い交点の初期値（番兵）に非常に大きな値を使うと、lerpでの選択で精度が落ちて、帯状の穴になりました。番兵は、交点の範囲に見合った小さな値にしてください。

断面は殻の影に入って、暗いくぼみのように見えます。BaseColorを黒、Specularを0にしてシーンの光を受けないようにし、固定の光方向と環境光で自前の陰影を付けてEmissiveで出します。影のパスはカメラ位置が光源側になって判定が狂うので、`ShadowReplace`で画素の位置だけの判定に切り替えます。

表裏は、頂点法線とカメラ方向の内積で判定しました。`TwoSidedSign`が実機で当てにならない疑いがあったためですが、本当に使えないかは未検証です。

メッシュのNaniteはオフにしてください。両面やマスクの裏面を確実に描くためです。

断面の深度は奥の裏面のままなので、他の物が刺さったり、接地影が少しずれたりすることがあります。Pixel Depth Offsetは手前に引けないため補正できません。v43.00の時点では、標準のマテリアル関数に断面を埋めるものは無く（距離関数・箱マスク・円柱の交差はあります）、`/Engine/`のアセット参照も検証エラーになるので、自前で組みます。

### 4. メッシュのclassごとの分岐を1か所に集める

```verse
# 断片（SM_PieceA / SM_PieceB / MI_Clip はアセットリフレクションで生成される型）
MakeSameMesh<internal>(Template:mesh_component, Owner:entity, Mat:MI_Clip):?mesh_component =
    if (SM_PieceA[Template]) then option{SM_PieceA{Entity := Owner, Body := Mat}}
    else if (SM_PieceB[Template]) then option{SM_PieceB{Entity := Owner, Body := Mat}}
    else false
```

置いてあるメッシュをキャスト（`SM_X[Comp]`）で見分けて、同じclassを作り直す関数です。取り込んだメッシュごとに`mesh_component`のサブクラス（`SM_X`、`<final>`）が生成され、素材スロットはそのclassの`var Body:material`になるので、class分岐が必要になります。こうして1つにまとめておけば、使う側は1行足すだけで済みます。

開始時にレベルのメッシュを差し替えるときは、古いメッシュを`RemoveFromEntity()`してから新しいメッシュを`AddComponents`しました（エディタ・MCPでは1 entityにmeshは1つです。[02_SceneGraphDesign/OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)）。元のメッシュを取り除かず、`Disable()`と当たりオフで隠しておくと、「元に戻す」も作れます。

### 5. 火花などの演出

色を変えないなら、`SpawnParticleSystem(アセット, 位置, ?Rotation := 法線に合わせた回転)`で足ります。色や数をVerseで変えたい場合は、生成された`particle_system_component`サブクラスのUserパラメータを書いてからentityに付けます（[NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)）。

## やりがちな失敗

- 平面をワールド座標で渡したままピースを動かすと、切り口が置いていかれます。
- 効いていない面を捨てずに切断面を足し続けると、スロットがすぐ溢れます。
- 断面を画素の位置だけで判定すると、2回目以降の切断で穴が出ます。
- 裏面の無い板のような、開いたメッシュには使えません。
- 断面をシーンの光で照らすと、殻の影で暗いくぼみに見えます。

## 確認したこと
- 片側だけ確認（v43.00実機）: 1の平面の渡し方、2の置き換え、5の`SpawnParticleSystem`。
- 片側だけ確認（v43.00エディタ）: 3の断面の塗り方。実機は撮影の解像度が低く、陰影の評価はできていません。
- 未検証: `TwoSidedSign`が実機で使えないかどうか。
- 確認済み（v43.00。ビルドと実機）: 4のclass分岐。

## 関連
- [MaterialParametersFromVerse](MaterialParametersFromVerse.md)
- [NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)
- [02_SceneGraphDesign/OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)
