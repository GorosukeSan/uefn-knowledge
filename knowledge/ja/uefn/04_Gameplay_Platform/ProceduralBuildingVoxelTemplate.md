# Verse だけで作る建築システム（Procedural Building テンプレートの設計）

> 要約: 標準の建築ではピースの組み方を変えられないので、Verseだけで自分の建築システムを作りたい。そんなときの手本になる構成です。
> 対象: UEFN v44.10 ／ 確かさ: 公式ドキュメント

## このテンプレートでできること

Fortniteの標準の建築は、床・天井・壁のプリセットです。ピースの組み方は変えられません。

そこで参考になるのが、Project BrowserのFeature Examples > Game Examplesにある「Verse - Procedural Building」です。建築をVerseだけで作っていて、メッシュの組み方を自分で決められます。ここでは、ボクセルのグリッドを編集し、変わるたびにメッシュを置き直す構成を紹介します。

### 1. 2段の流れ

1段目は、ボクセルのグリッド（3Dの升）に、BuildingとParkの2種類のボクセルを足したり消したりします。2段目は、グリッドが変わるたびに、ボクセルの情報から必要なメッシュを正しい場所へ出します。結果は入力で決まり、必要な分だけ消して出し直します。

テンプレート内では、建築エリアごとに`build_zone`デバイス、build_system、spawner_device、spawner_asset_referencesデバイスがあります。build_zoneは升の単位の寸法を持ち、置いた位置が原点です。建築エリアはvoxel_grid、mesh_grid、wfc_systemも持っています。プレイヤーがVolumeデバイスでbuild_zoneに入ると、入力とボクセル編集用のplayer_dataができます。

### 2. グリッドと入力

ボクセルの座標は、整数のX・Y・Zを持つ`vector3i`です。グリッドは`voxel_cell`のoptionの1次元配列で、3D座標から1次元の添字に直す関数を持っています。種類を増やすときは、enumを拡張します。

どのボクセルの、6面のどの面に当たったかは、ray_casterが求めます。カメラの位置をグリッドのローカル座標に直して升の大きさで割り、次の升へ進めながら固体かを調べます。この情報は、ハイライトや、面の隣に新しいボクセルを置くときに使います。

毎フレーム、SelectModeTick_Traceが編集とカーソルを処理します。置くと消すの切り替えは、Input Triggerデバイス2つ（FireとAim）です。Fireを押し続けると、平面に続けて置けます。置く前には、プレイヤーが重なっていないかを確かめます。

Parkのボクセルは「表面だけ」なのでレイを遮らず、固体の上にしか置けません。こういう種類を足すときは、CategoryIsSurfaceOnlyで指定します。

### 3. プロップの実行時スポーン

テンプレートの解説の時点では、`creative_prop_asset`はVerseのマニフェストに自動では出てきません。そのため、`piece_type_dir`の`piece_type`という代理のオブジェクトで参照します。`spawner_asset_references`デバイスの`@editable`と、代理から実際のアセットへの対応表でつなぐ形です。

メッシュを足すときは、次の順で進めます。

1. BuildingPropを作る
2. 代理を足す
3. デバイスにプロパティを足す
4. 対応表を更新する
5. 再ビルドして、プロパティを実アセットへ向ける

### 4. 生成の2方式

3Dの建物は、Shape Grammarで作っています。同じ種類のボクセルを大きな凸の箱にまとめ、規則が箱を小さく分けて次の規則へ渡します。規則は`vo_base`を継ぐVerseのクラスで、Operateを上書きし、箱の大きさなどで次の規則（`vo_pass` / `vo_fail`）を決めます。

規則の木は`rs_base`を継ぐクラスの`setupRules`で作り、根を`VO_root`にします。規則の組はInitRuleSetsで作り、SelectRuleSetで種類に割り当てます。同じボクセルでも、別の規則を当てれば別の見た目になります。

平面の公園の方は、Wave Function Collapseです。タイルと、隣り合える関係を決めます。各辺に+Yから時計回りでラベルを付けて、ラベルが合うタイルだけ置けるようにします。位置を1つ選んで候補から無作為に決め、その影響を他の位置の候補へ伝える、というのを全部決まるまで繰り返します。wfc_systemが全タイルの状態を持ち、`vo_wfc`が状態を読んでメッシュを出します。

新しい種類を足す場合は、`build_category`のenumを足して`case`を直します。あとは、rs_baseを継ぐ規則の組を作り、SelectRuleSetに足します。公園のメッシュを足すなら、プロップ、ラベル、wfc_meshの定義、`Model.AddMesh`です。ClearRegionとAddRegionでボクセルをコードから出すこともできるので、無作為のレベル生成の出発点にもなります。

### 5. Verseの速度

配列を返すときは、要素を1つずつ足すより、`for`で組み立てた方が速いです。足すたびに配列が複製され、最悪だとO(N²)になります。

大きな配列は値で渡さず、オブジェクトに入れてメソッドを呼ぶか、そのオブジェクトを渡します。多次元配列は、最初の`[]`が次の`[]`にコピーを渡すので遅いです。どこが重いかは、`profile`で測ってください。

また、`.Length`はコピーを作るので、大きな配列では長さを自分で持つ方が速いことがある、とされています（未検証）。

## やってしまいがちな書き方

`creative_prop_asset`を代理と対応表なしで参照しようとするのはつまずきの元です。大きな配列を毎回値で渡して、要素を足しながら返すのも避けましょう。

## 確認したこと
- 公式ドキュメントで確認: このページ全体の内容。5の速度の話も公式の記述で、実測はしていません。
- 未検証: 大きな配列で、長さを自分で持つと速くなるか。

## 関連
- [FeatureExamplesAndTemplates](FeatureExamplesAndTemplates.md)
- [CreativePropAssetsAndSpawn](CreativePropAssetsAndSpawn.md)
- [01_VerseLanguage/MutabilityAndContainers](../01_VerseLanguage/MutabilityAndContainers.md)
- 公式ドキュメント（2026-12-17に確認）: [Procedural Buildingテンプレート](https://dev.epicgames.com/documentation/fortnite/procedural-building-template-in-unreal-editor-for-fortnite)
