# モバイルで消える・粗くなる・暗くなる物のチェックリスト

> 要約: PCでは正しいのに、スマホや低画質だけで文字や空が粗い、エフェクトが出ない、小物が消える、というときの確認項目です。原因の候補を上から順に確かめていきます。
> 対象: UEFN v43.12

## PCでは正しいのに崩れる

モバイルは、テクスチャのストリーミング、LOD、マテリアルの精度、描画距離、Naniteの扱いがPCと違います。エディタのモバイルプレビューがあっても、実機と一致するとは限りません。

原因は1つとは限らないので、当てはまる項目を順番に確かめてください。

## チェックリスト

### 1. 文字画像・ナレーション画像が粗い

UEFNの画像は、ストリーミングできることが必須です。`Never Stream`をオンにすると、チェックインのクック検証で「Texture needs to support streaming」が出ます。

UIグループの画像は基本的にストリーミングされず、常に一番くっきり出ます（Epicの「Textures Best Practices in Fortnite」。2048未満で、2の累乗でなくても大丈夫です）。WorldなどのほかのグループはNever Streamを使えず、ミップマップも必須なので、違反するとクックでエラーになります。Worldで作った文字画像が粗い場合は、UIグループに変えてみましょう。ただし、ストリーミングしない画像は約4 MBのものでも、島全体のメモリ上限に数えられます。

LOD BiasやLOD Groupの変更はPCにも効くので、モバイルだけ良くしたいときは避けてください。

4096の文字画像の代わりに、2048系のSDF（距離画像）にする方法もあります。各画素には、縁からの距離を0.5 ± d/24で入れます。圧縮はGrayscale、sRGBオフ、LODバイアス0で取り込み、マテリアルで`(d−0.5)/(|DDX d|+|DDY d|)+0.5`を0〜1に収めて切り出します。

テクスチャは、同じ名前で取り込めば置き換えられます（`SoundWaveToolset.ImportFile`は既存を上書きできません。[Audioデバイス](AudioDevices.md)）。ローカライズ版のテクスチャは、同じパスと名前のまま中身だけ差し替えます（[UIの文言とローカライズ](UITextLocalization.md)）。

### 2. 空のキューブマップの粗さ・縞

空のマテリアルで、Float Precision ModeをFull（モバイルのデフォルトは16bit）、Compression QualityをHighestにします。ASTCのブロックが細かくなり、PCのBCには影響しません。

モバイル（ES3_1）の空は、マテリアルで明るい色をなだらかに抑えているかどうかで、見た目が変わります。Overlayの重ねは[ライティング・露出・画質別の出し分け](LightingAndNonLumen.md)を見てください。

### 3. NiagaraのエミッターがPCでは出てモバイルで出ない

エミッターのPlatformsで、Mobile・IOS・Androidが`qualityLevelMask 0`（全画質で出さない）になっていると、モバイルでは出ません。`deviceProfileStates: []`、`qualityLevelMask: 31`にすると、全画質で出す設定になります。重い場合は、モバイルだけ数を減らしてあげましょう。

Niagaraのエフェクトタイプ（Effect Type）の`NET_All_Same`には、機種ごとに表示を減らす設定が入っていません。

### 4. 小さなメッシュだけ消える

小さなStaticMeshの`cached_max_draw_distance`を見ます。値が入っていると、カメラがその距離より離れたときに描かれません。0なら、距離では消えません。

### 5. Naniteメッシュが崩れる・マスクが効かない

Naniteメッシュは、Naniteを使えない機種ではフォールバックのメッシュで描かれます（Unreal Engineの公式ドキュメント）。フォールバックは三角形を減らした形です。細かい形が崩れるときは、メッシュのNanite設定でFallback Targetを選び、残す三角形の割合（Fallback Triangle Percent）を上げてください。

NaniteメッシュはOpacity Mask（マスク）を無視します（`r.Nanite.AllowProgrammableRaster=0`）。縁をマスクで崩したい場合は、置き物を「Naniteを使わない」にしてください。

### 6. 体のテクスチャがぼやける

LODバイアスが1のテクスチャは、常に1段小さい解像度で使われます。0にすると元の解像度に戻り、その分GPUメモリを使います。

### 7. UIの拡大でモバイルだけ文字がにじむ

`RenderTransform`のScaleは、文字を元の大きさで描いてから絵として引き伸ばします。そのため、タッチ用に1.5倍や2倍にしたカードや一覧はぼやけます。フォントサイズや欄のサイズを上げて、Scale 1.0に書き直しましょう（[UMGで押せない・ずれる・にじむ原因](UMGHitTestAndLayout.md)）。

### 8. 低画質で元の板が消えて複製が出ない

低画質用に複製を用意するときは、High / Lowの出し分けをシーン側で行ってください。マテリアル内の品質別スイッチは使われません（[ライティング・露出・画質別の出し分け](LightingAndNonLumen.md)）。

## やりがちな失敗

- モバイルの粗さを見てLOD BiasやLOD Groupを変えると、PCにも効いてしまいます。
- 原因を1つに決めて、ほかを調べないのは危険です。
- エディタのモバイルプレビューだけで判断しないでください。実機でも見ましょう。

## 関連
- [ライティング・露出・画質別の出し分け](LightingAndNonLumen.md)
- [Niagaraとキャラクター追従VFX](NiagaraAndCharacterVFX.md)
- [UMGで押せない・ずれる・にじむ原因](UMGHitTestAndLayout.md)
- [UIの文言とローカライズ](UITextLocalization.md)
- [Audioデバイス](AudioDevices.md)
