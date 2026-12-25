# UMG のボタンと画像の見た目（透明ボタン・テクスチャフィット・9 スライス）

> 要約: 画像だけのボタンや好きな文字色のボタンが作れない、テクスチャが小さく見える、丸アイコンや9スライスを作りたい、というときのやり方をまとめます。
> 対象: UEFN v43.12

## 何が引っかかるのか

UEFNのUMGでは、ボタンの親クラスとして継承できるものが限られています。ボタンの文字色はフォントのマテリアルで固定されていて、外から変えられません。また、他の人が用意したテクスチャは透明の余白が大きいことがあり、そのまま貼ると小さく見えます。

順番に対処していきます。

### 1. ボタンの親クラス制約

v42系では、`CreateWidgetBlueprint`の親に指定できるボタンは`UEFN_Button_Loud`だけです。`UEFNButtonBase` / `CommonButtonBase` / `UEFN_Button_Stylable`は「not permitted」になります。

Custom Button（`UIFrameworkCustomButtonWidget`）はUserWidgetではないので継承できません。WBPの中に置いて使います。

Loudの子WBPに子ウィジェットを足すと、親のツリーが置き換わって、親BPの処理が警告を出します。Loudを継承する場合はウィジェットを足さず、クラスデフォルト値（text = ""、backgroundMaterial、borderMaterial）だけを変えてください。

### 2. 透明ボタン + 下に重ねた画像 / TextBlock

文字色を自由にしたいときは、ボタンの文字を使わないのがオススメです。親クラスを探し回る必要はありません。

1. Loudを複製して、background / borderマテリアルを透明なMI（TintのA = 0）にした「透明ボタン」を作ります
2. Overlayの一番上に、透明ボタンをFillで置きます
3. その下に、背景のImageとTextBlock（HitTestInvisible）を敷きます

これで、文字色はTextBlock側で自由に決められます。表示を切り替えるバインドは、ボタンだけでなく背景と文字のVisibilityにも設定してください。

LoudからLoud派生への`ReplaceWidgetWithTemplate`なら、名前・スロット・view event・バインド・DesiredFocusWidgetの参照を保ったまま置き換えられます（[MCPでWidget Blueprintを組む](UMGAuthoringViaMCP.md)）。Custom Buttonへ置き換える場合は配線を作り直すことになり、手間が大きいです。

### 3. 画像の差し替え

texture型のVerseフィールドを、`MVVMK2Node_MakeBrushFromSoftTexture`を通してImage.Brushにバインドします。ピンへの入力は要りません。

ボタンのBackgroundMaterialへtextureを直接バインドすることは、型が合わないのでできません（v42系）。

### 4. 透明余白の切り抜きと色

透明の余白は、PNGに書き出して不透明部分の範囲を測り、Imageブラシの`uVRegion`で枠の部分だけを切り出します。

内側が半透明の黒になっているテクスチャは、`colorAndOpacity`を白に戻してください。暗い色を掛けると、枠まで暗くなります。

### 5. テクスチャフィット用のUIマテリアル

テクスチャを枠に合わせて表示するには、マテリアルドメイン`MD_UI`、Translucentの親マテリアルを作ります。`UV' = (UV - 0.5 - Offset) / Scale + 0.5`として、0〜1の外をマスクします。

表示先の縦横比は、マテリアル内で`|DDY(V)| / |DDX(U)|`から求めると、Widgetのサイズに自動で追従します。ただし、Widgetを回転させると狂います。テクスチャの幅・高さと「内寸」（アルファで抜いた余白を除いた絵の大きさと中心のずれ）はパラメータで渡し、Contain / Coverを切り替えます。

はまりやすい所は次のとおりです。

- ComponentMaskのデフォルトはRGの両方なので、1軸だけのマスクになりません
- オフセットは、拡大する前に引きます
- 作成直後の`CaptureAssetImage`は、シェーダーが未コンパイルで透明に写ります
- Verseの`color`にはAが無いので、透明度は別のパラメータにします

### 6. 丸アイコン・斜めの帯

アイコンを丸く切り抜くには、UIドメイン・Translucentのマテリアルで、UVの中心からの距離を使って、外を透明、縁を白、中をアイコンにします。Verseで生成したマテリアルインスタンスにIcon（texture）とHasIconを入れ、`material_block.SetImage`に渡します。アイコンの取得元は、entity（とその子孫）の`icon_component.Icon`です。

斜めの帯はImageのshear（例: −12）、イタリック風の文字はTextBlockのskewAmountを使います。

### 7. `texture_block`には不透明度を変えるAPIがv43.12のdigestでは無い → 3段階のフェード

v43.12のdigestで`texture_block`に使えるのは、`SetTint` / `SetImage` / `SetDesiredSize` / `SetTiling`だけです。黒背景つきの画像を「色を薄くして消す」と、画像の背景は黒のまま残って、画像の外側だけ先に下の景色が見えてしまいます。

そこで、次の3段階で消します。

1. 全面の黒い板（`color_block`）は不透明のまま、文字を先に消します
2. 画像を隠します
3. 残りの時間で、板を画面全体で一様に薄くします

画像は元の縦横比のまま出してください。1600×400に伸ばすと潰れます。

### 8. 9スライス（Box描画）の寸法指定

Marginは0〜1の比率で指定します。素材ごとの例は次のとおりです。

| 素材 | Margin | 動き |
|---|---|---|
| ダイアログ外枠512×512 | 0.45×4 | 左右上下の230pxが固定です |
| ボタン枠512×128 | 0.46 / 0 / 0.46 / 0 | 横だけ伸び、高さは固定です |

Top / Bottomが0の素材は、表示の高さを原寸のYにそろえます。

透明の余白が左右46px・上下19pxある素材をそのまま並べると、透明な部分どうしが重なって、隣のボタンを押してしまいます。透明ボタンのスロット余白を46 / 19 / 46 / 19にして、押せる範囲を見える部分だけにしましょう。隣との間は、負の余白で詰めます。補足の帯は、別のImageをPanel直下に固定で置きます（枠より上、文字より下です）。

セッションで枠が大きく描かれる例は、[UMGで押せない・ずれる・にじむ原因](UMGHitTestAndLayout.md)の6にあります。

### 9. プレイヤーのキャラクターのアイコンをVerseで取る

`fort_character`の`GetEntity[]`でキャラクターのentityを取り、`FindDescendantComponents(icon_component)`でアイコンの部品を探して、`Icon`（texture）を読みます。`fort_player_character`は`icon_component`を持っています（digest）。

これをWBPのtextureフィールドに渡せば、「アイコン + 名前」の一覧が作れます（[UMGのVerseフィールドとView Binding](UMGVerseFieldBinding.md)の12）。`icon_component`はアイテムのentityにも付く部品なので、見つかった部品がどのentityのものかを確かめてから使ってください。

## 関連
- [MCPでWidget Blueprintを組む](UMGAuthoringViaMCP.md)
- [UMGで押せない・ずれる・にじむ原因](UMGHitTestAndLayout.md)
- [UMGのVerseフィールドとView Binding](UMGVerseFieldBinding.md)
