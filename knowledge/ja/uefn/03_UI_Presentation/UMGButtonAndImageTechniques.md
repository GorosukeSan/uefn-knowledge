# UMG のボタンと画像の見た目（透明ボタン・テクスチャフィット・9 スライス）

> 要約: UEFN の UMG で「画像だけのボタン」「好きな文字色のボタン」「テクスチャを枠に合わせて表示」「丸アイコン」「9 スライス」を作るときの制約と定石。v42 系の実機記録では、ボタンの親にできるのは `UEFN_Button_Loud` だけ（v43.12 で確かめた記録は無い）、文字色は透明ボタン + 下の TextBlock で決める、`texture_block` には不透明度の API が無い、など。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（項目ごとに印を付けた）

## 問題 / 背景
- ボタンの親クラスとして継承できるものが限られる。
- ボタンの文字色はフォントのマテリアルで固定され、外から変えられない。
- 他の人が用意したテクスチャは透明余白が大きく、そのまま貼ると小さく見える。

## 解決策

### 1. ボタンの親クラス制約（片側だけ確認: v42 系の実機記録）
- `CreateWidgetBlueprint` の親に指定できるボタンは、v42 系の実機記録では `UEFN_Button_Loud` だけ（v43.12 で確かめた記録は無い）。`UEFNButtonBase` / `CommonButtonBase` / `UEFN_Button_Stylable` は「not permitted」。
- Custom Button（`UIFrameworkCustomButtonWidget`）は UserWidget ではないので継承不可。WBP の中に置いて使う。
- Loud の子 WBP に子ウィジェットを足すと親のツリーが置き換わり、親 BP の処理が警告を出す。**Loud 継承はウィジェットを足さず、クラス既定値（text = ""、backgroundMaterial、borderMaterial）だけ変える**。

### 2. 透明ボタン + 下に重ねた画像 / TextBlock
- Loud を複製し、background / border マテリアルを透明な MI（Tint の A = 0）にした「透明ボタン」を作る。
- Overlay の最上位に透明ボタンを Fill で置き、その下に背景 Image と TextBlock（HitTestInvisible）を敷く。文字色は TextBlock 側で自由に決められる。
- 表示切替のバインドはボタンだけでなく背景・文字の Visibility にも張る。
- Loud → Loud 派生への `ReplaceWidgetWithTemplate` は名前・スロット・view event・バインド・DesiredFocusWidget 参照を保ったまま置換できる（[UMGAuthoringViaMCP](UMGAuthoringViaMCP.md)）。Custom Button への置換は配線の作り直しが必要でコストが大きい。

### 3. 画像の差し替え
- texture 型 Verse フィールド → `MVVMK2Node_MakeBrushFromSoftTexture` → Image.Brush にバインドする（ピン入力不要）。
- ボタンの BackgroundMaterial へ texture を直接バインドすることは型不一致でできない（片側だけ確認: v42 系の実機記録）。

### 4. 透明余白の切り抜きと色
- 不透明部分の範囲を測り（PNG に書き出して計測）、Image ブラシの `uVRegion` で枠部分だけ切り出す。
- 内側が半透明黒のテクスチャでは `colorAndOpacity` を白に戻す（暗色を掛けると枠も暗くなる）。

### 5. テクスチャフィット用の UI マテリアル
- マテリアルドメイン `MD_UI`、Translucent の親マテリアルで `UV' = (UV - 0.5 - Offset) / Scale + 0.5`、0〜1 の外をマスク。
- 表示先の縦横比はマテリアル内で `|DDY(V)| / |DDX(U)|` から求めると Widget サイズに自動追従する（Widget を回転させると狂う）。
- テクスチャの幅・高さと「内寸」（アルファで抜いた余白を除く絵の大きさ・中心ずれ）をパラメータで渡し、Contain / Cover を切り替える。
- 罠: ComponentMask の既定は RG 両方で片軸マスクにならない／オフセットは拡大前に引く／作成直後の `CaptureAssetImage` はシェーダー未コンパイルで透明に写る／Verse の `color` には A が無い（透明度は別パラメータ）。

### 6. 丸アイコン・斜めの帯
- 丸く切り抜くアイコン: UI ドメイン・Translucent のマテリアルで、UV 中心からの距離により外 = 透明・縁 = 白・中 = アイコン。Verse から生成したマテリアルインスタンスに Icon（texture）と HasIcon を入れ、`material_block.SetImage` に渡す。アイコンの出所は entity（とその子孫）の `icon_component.Icon`。
- 斜めの帯は Image の shear（例 −12）、イタリック風の文字は TextBlock の skewAmount。

### 7. `texture_block` には不透明度を変える API が v43.12 の digest では無い → 3 段階のフェード（digest の宣言）
- v43.12 の digest では、`texture_block` で使えるのは `SetTint` / `SetImage` / `SetDesiredSize` / `SetTiling` のみ。黒背景つきの画像を「色を薄くして消す」と、画像の背景は黒のまま残り、画像の外側だけ先に下の景色が見える。
- 対策: 全面の黒い板（`color_block`）は不透明のまま文字を先に消す → 画像を隠す → 残り時間で板を画面全体で一様に薄くする、の 3 段階にする。画像は元画像の縦横比のまま出す（1600×400 に伸ばすと潰れた）。

### 8. 9 スライス（Box 描画）の寸法指定（片側だけ確認: 資料の値で読み戻し）
- Margin は 0〜1 の比率。ダイアログ外枠 512×512 は Margin 0.45×4（左右上下 230px 固定）、ボタン枠 512×128 は Margin 0.46 / 0 / 0.46 / 0（横のみ伸ばし、高さ固定。Top / Bottom = 0 の素材は表示高さを原寸の Y と揃える）。
- 透明余白が左右 46px・上下 19px ある素材をそのまま並べると、透明部どうしが重なって隣のボタンを押してしまう → 透明ボタンのスロット余白を 46 / 19 / 46 / 19 にして押せる範囲を見える部分だけにし、隣との間は負の余白で詰める。補足帯は別 Image を Panel 直下に固定配置する（枠より上・文字より下）。
- セッションで枠が大きく描かれる例は [UMGHitTestAndLayout](UMGHitTestAndLayout.md) の 6。

## アンチパターン
- Loud 継承 WBP に子ウィジェットを足す。
- ボタン文字の色を変えようとして親クラスを探し回る（文字は別 TextBlock にする）。
- 透明余白付きのテクスチャをそのまま Image に貼ってサイズで調整する。

## 関連
- [UMGAuthoringViaMCP](UMGAuthoringViaMCP.md)
- [UMGHitTestAndLayout](UMGHitTestAndLayout.md)
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md)
