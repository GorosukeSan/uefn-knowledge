# モバイルで消える・粗くなる・暗くなる物のチェックリスト

> 要約: PC では正しいのに、モバイル（スマホ・低画質）だけで文字や空が粗い、エフェクトが出ない、小物が消える、ロゴが崩れるときの確認項目。原因の候補を上から潰す。テクスチャは `Never Stream` 禁止（チェックインのクックで落ちる）、Niagara エミッターの Platforms 設定、Nanite は Opacity Mask を無視する、`RenderTransform` の Scale は文字をにじませる、など。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（エディタ・チェックインのクック検証での記録。モバイル実機の見た目は未確認のものが多く、各項目に明記）

## 問題 / 背景
- モバイルは、テクスチャのストリーミング・LOD・マテリアルの精度・描画距離・Nanite の扱いが PC と違う。
- エディタには「モバイルプレビュー」があっても、実機と一致するとは限らない。**消える・粗くなる原因は 1 つとは限らず、見立てを外した例が複数ある**。

## 解決策（チェックリスト）

### 1. 文字画像・ナレーション画像が粗い（片側だけ確認（v43.12。チェックイン時のクック検証）。モバイル実機での改善は未確認）
- UEFN の画像は、**ストリーミング可能であることが必須**。`Never Stream` をオンにすると、チェックインのクック検証で「Texture needs to support streaming」が出る。
- テクスチャグループ: UI グループの画像は基本的にストリーミングされず、常に最もくっきり出る（Epic の「Textures Best Practices in Fortnite」。2048 未満、2 の累乗でなくてよい）。World など他のグループは、`Never Stream` 禁止・ミップ必須で、違反するとクックでエラー。World で作った文字画像が粗い場合は、UI グループに変える。ストリーミングしない画像は、島全体のメモリ上限に数えられる（約 4 MB の画像でも）。
- LOD Bias / LOD Group の変更は PC にも効く。モバイルだけ良くしたいときは避ける。
- 4096 の文字画像の代わりに、2048 系の SDF（距離画像。各画素に縁からの距離を 0.5 ± d/24 で格納）にし、圧縮 Grayscale・sRGB オフ・LOD バイアス 0 で取り込み、マテリアルで `(d−0.5)/(|DDX d|+|DDY d|)+0.5` を 0〜1 に収めて切り出す方法がある。
- 既存アセットと同名で取り込むときは、テクスチャは「同じ名前で置き換え」ができた（`SoundWaveToolset.ImportFile` は既存を上書きできない。[AudioDevices](AudioDevices.md)）。ローカライズ版テクスチャは、同じパス・同じ名前で中身だけ差し替える（[UITextLocalization](UITextLocalization.md)）。

### 2. 空のキューブマップの粗さ・縞（片側だけ確認（v43.12 エディタ・クックの記録）。モバイル実機は未確認）
- 空のマテリアルで Float Precision Mode を Full（モバイル既定は 16bit）、Compression Quality を Highest（ASTC のブロックが細かくなる。PC の BC には影響しない）にすると、PC の見た目を変えずにモバイルだけ改善できる見込み（未検証: モバイルでの見た目は確かめていない）。
- 乱数に `sin` の大きな値（時間×12 など）を入れると、区切りで線が切れ切れになり、モバイルで粗くなる。0〜63 の小さい整数だけで作る（未検証）。
- モバイル（ES3_1）の空は、別の経路で明るい側をなだらかに抑える作りと、抑えが無い作りで差が出た。Overlay の重ねは [LightingAndNonLumen](LightingAndNonLumen.md)。

### 3. Niagara のエミッターが PC では出てモバイルで出ない（片側だけ確認（v43.12。エディタの設定読み取りと修正。モバイル実機で出るようになったかは未確認））
- エミッターの Platforms が Mobile・IOS・Android で `qualityLevelMask 0`（全画質で出さない）になっていた。`deviceProfileStates: []`、`qualityLevelMask: 31` にして解消。作者が重さを考えて意図的に切った可能性があるので、重ければモバイルだけ数を減らす。
- Niagara の効果の種類 `NET_All_Same` には、機種別の間引きは入っていなかった。
- 距離場（Distance Field）での接触発光は、モバイルでは無効になる（未検証）。

### 4. 小さなメッシュだけ消える（未検証: 見立て。別の原因と判明した事例が 1 件）
- プロジェクト初期設定で、小さな StaticMesh に `cached_max_draw_distance`（例: 数千）が付くことがある。セッションは画質で描く距離が縮み、カメラが引くと、その小物だけ消える（エディタは長いので見える）。スケルタルは 0（距離で消えない）。

### 5. Nanite メッシュが崩れる・マスクが効かない
- Nanite メッシュはモバイルで使えず、LOD 1・2（三角形 1/2・1/4）に切り替わる（未検証: 根拠の記録が無い）。平たい文字ロゴは崩れて消えたように見える疑い。小さく映るロゴは LOD0 固定（`ForceLod0`）にする（未検証: 疑い）。
- **Nanite メッシュは Opacity Mask（マスク）を無視する**（片側だけ確認（v43.12 エディタ。撮影の前後比較）。`r.Nanite.AllowProgrammableRaster=0`）。縁をマスクで崩したいなら、置き物を「Nanite を使わない」にする。マスク付きの板（Nanite オン）にも同じ可能性がある。
- スクリプトで Opaque → Masked に変更しても、材質の内部の「マスクだが不透明とみなしてよい」印が再計算されず、`get_blend_mode` が Opaque のままになる事例がある（未検証: Python・MCP から読み書きできないとみられる。材質エディタでブレンドモードを変えて戻し、適用・保存で再計算される想定）。

### 6. 体のテクスチャがぼやける（未検証: 見立て）
- LOD バイアスが 1 のままのテクスチャ（常に 1 段小さい解像度で使われる）が多数あった。0 にすると、その分 GPU メモリが増える見込み。

### 7. UI の拡大でモバイルだけ文字がにじむ（片側だけ確認（v43.12。実機の報告と仕組みの説明））
- `RenderTransform` の Scale は、文字を元の大きさで描いてから絵として引き伸ばす。タッチ用に 1.5 倍・2 倍にしたカードや一覧がぼやけた。**フォントサイズ・欄のサイズを上げて Scale 1.0 に書き直す**（[UMGHitTestAndLayout](UMGHitTestAndLayout.md)）。

### 8. 低画質で元の板が消えて複製が出ない（未検証: 疑い）
- 画質管理 actor の High / Low の出し分けで、複製のマテリアルが描けていない疑い。出し分けはシーン側で行い、マテリアル内の品質別スイッチは使われない（[LightingAndNonLumen](LightingAndNonLumen.md)）。

## アンチパターン
- モバイルの粗さを見て、LOD Bias や LOD Group を変える（PC にも効く）。
- 原因を 1 つに決めて他を調べない（見立てを外した事例がある）。
- エディタのモバイルプレビューだけで確認済みとする。

## 関連
- [LightingAndNonLumen](LightingAndNonLumen.md)
- [NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)
- [UMGHitTestAndLayout](UMGHitTestAndLayout.md)
- [UITextLocalization](UITextLocalization.md)
- [AudioDevices](AudioDevices.md)
