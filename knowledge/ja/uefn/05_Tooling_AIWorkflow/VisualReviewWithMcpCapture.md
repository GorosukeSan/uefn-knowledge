# MCP の画像取得で配置と見た目を検証する

> 要約: MCPで組んだレベルが、数値は合っているのに壁が逆を向いていたり浮いていたりしないかを、画像を撮り比べて確かめる方法です。
> 対象: UEFN v44.00

## はじめに
数値を読み戻すだけでは、壁の向き、めり込み、床からの浮きなどを見落とします。撮るたびにカメラの条件が違うと前後比較になりませんし、ポリゴン数やビルド成功を見た目の合否と混同してしまうこともあります。

ここでは、`SceneCaptureToolset.CaptureEditorViewport`とビューモードの切り替え、`SceneTools.trace_world`を使って、固定した条件で撮り比べる方法を紹介します。MCPでレベルを組んだ後の確認や、見た目改善を頼まれたときに使ってください。

シーンキャプチャToolset（オフスクリーン撮影）の性質は6にまとめています。背景透過のアイコンを撮りたい場合は[TransparentIconCapture](TransparentIconCapture.md)を見てください。

## 撮り方とレビューの進め方

### 1. 撮影
`SceneCaptureToolset.CaptureEditorViewport`は、引数なしなら今のカメラ（FOV 90透視）で撮ります。`captureTransform`を渡せば、ビューポートを動かさずに好きな位置から撮れます。annotationsでグリッドやラベルを重ねることもできます。

ツール定義にある引数は、`captureTransform` / `annotations` / `bShowUI` / `viewportId`です。`bShowUI`はfalseで移動ギズモや選択の枠を消す、と説明されています。解像度の引数はなく、撮れる画像はビューポートと同じ大きさです。ビューポートが横長の場合は、撮った後で切り出します。`EditorAppToolset`に`CaptureViewport`という名前のツールはありません。

前後を比べるときは、真上・真横・正面の三面図にあたる3枚を、同じ値で撮ります。距離の目安は、対象の半径Rに対して`D ≈ R × 1.3`です。真上はyaw 0に揃えないと、画像が回転してしまいます。

真上からは屋根しか写らないことが多いので、出入口の近くからも撮っておきます。邪魔になる参考アクタは、撮影中だけ`set_actor_hidden`します。床の高さは`SceneTools.trace_world`で下向きに測ります。複製して配置する前に、各点から床までの距離が同じかを確かめてください。

![入口と、中に柱と箱がある屋根の無い小部屋を、真上・真横・正面（入口側）から同じ距離で撮った3枚](../../../../assets/uefn/05_Tooling_AIWorkflow/VisualReviewWithMcpCapture/threeview.webp)

*屋根の無い部屋の例です。真上では中の柱と箱の位置、正面（入口側）では入口が分かります。真横からは壁しか写らないので、1方向だけでは見落とします。*

### 2. ビューモード
`SetViewportViewMode("VMI_Lit" / "VMI_Unlit" / "VMI_Clay" / "VMI_Wireframe")`のようにして切り替えます。値はEViewModeIndexの名前で、一覧はツール定義（MCPの`describe_tools`）に載っています。`VMI_Lit_Wireframe`は一覧に無いので、渡すとエラーになります。

ややこしいのが、名前と表示名のずれです。`VMI_Wireframe`の表示名は「CSG Wireframe」で、「Wireframe」と表示されるのは`VMI_BrushWireframe`のほうです。

| 値 | 見え方 |
|---|---|
| `VMI_Lit` | 陰影で形と内側が分かります |
| `VMI_Unlit` | 陰影が無く、同じ色の面が1枚の板に見えるので、形の確認には使いません |
| `VMI_Clay` | 白い面にワイヤーが重なります |
| `VMI_Wireframe` | 背景が黒になり、奥の線まで透けます。線が混むので対象に寄って使いましょう |

今のビューモードを取得するツールはありません（ShowFlagには`GetShowFlag` / `SetShowFlag`があります）。そのため、終わったら必ず`VMI_Lit`に戻して、`SetShowFlag`で変えた表示も元に戻してください。

![入口と、中に柱と箱がある小部屋を、同じカメラ値で4つのビューモードで撮った比較。左上VMI_Lit、右上VMI_Unlit、左下VMI_Clay、右下VMI_Wireframe](../../../../assets/uefn/05_Tooling_AIWorkflow/VisualReviewWithMcpCapture/viewmodes.webp)

*同じ`captureTransform`でビューモードだけを変えた4枚です。Unlitだけは、内側の柱と箱が見分けられません。*

### 3. MCPで撮れないもの
エディタのシーンキャプチャ（SceneCaptureToolsetのCapture）には、3D UMGの看板（WBPの`_entity`）が写りません。看板の見た目は、プレイ中のクライアントのスクリーンショットで確かめます（下の5）。撮るまでは、レビューの記録で「未検証」に分けておいてください。

`CaptureAssetImage`は256pxの固定角で、Widget BPには対応していません。WBPの画像がほしい場合は、`RenderToolset.RenderAsset`にWBPを渡すと得られます（[McpCapabilityMatrix](McpCapabilityMatrix.md)、[03_UI_Presentation/UMGAuthoringViaMCP](../03_UI_Presentation/UMGAuthoringViaMCP.md)）。UMGデザイナーの画面などは、ウィンドウキャプチャで代わりにします（規約は[AutomationToolSecurity](AutomationToolSecurity.md)）。

### 4. レビューの書き方
最初に「読ませたいもの3つ・避けたい読まれ方3つ」と、視聴距離と端末を確認します。問題は、位置 / 形 / つながり / 密度 / 材質 / 光 / カメラ / UIに分類して、「どこの何がどうなっているか」で書きます。

記録では「画像から分かること（事実）/ 推測 / 好み / 未検証」を分けます。画像は貼らずに、カメラ値・ビューモード・結果を文章で残しておけば再現できます。

変更は1回に1つにして、同じカメラ値で撮り直します。ライティングで形は直りません。また、ポリゴン数やビルド成功を見た目の合否と読み替えないでください。最終判断はユーザーです。

### 5. プレイ中のクライアントを撮る
MCPでプレイセッションを起動すると（[McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)の「プレイセッション」）、FortniteクライアントはOS側の画面キャプチャで撮れます。ウィンドウ単位のスクリーンショットのツールを使えば、3D UMGの看板の文字も確かめられます。

キャプチャのツールに許可を出すときは、アプリ名に`FortniteClient-Win64-Shipping.exe`を指定してください。`Fortnite`では見つかりません。

キャラクターを動かすには`InputToolset.ApplyInput`を使います。`SessionToolset.ListClients`のclientIdを渡すと、プレイセッションのクライアントにキーが届きます（SpaceBarでジャンプ、Wで前進）。位置は`FortPlayerToolset.GetLocalPlayerState`で読めます。詳しくは[McpCapabilityMatrix](McpCapabilityMatrix.md)の「プレイヤーの入力」にあります。v43.xまではOSの合成キー入力（ウィンドウへのキー送信）がクライアントに届きません。その版ではVerseの`TeleportTo`で動かします。

決まった場所から撮りたい場合は、Verseの`TeleportTo`でプレイヤーを動かすほうが再現しやすいです。「一定間隔で各地点へテレポートしてログを出す」componentを一時的に置いて、ログの時刻に合わせて撮ります。撮り終えたら外してください。

なお、`SceneCaptureToolset.CaptureGameViewport`はクライアントにルーティングできず、`BeaconClientsToolset.ListClients`のクライアントも0件になります（v43.00）。プレイ中の画面は、上の画面キャプチャで撮ります。

### 6. シーンキャプチャ（オフスクリーン撮影）の性質
v43.00の`SceneCaptureToolset`は、ビューポートを動かさずに撮れます。Lit / BaseColor / HDRは使えますが、ShaderComplexityは空の画像になります。マテリアルの負荷は、`MaterialToolset.GetStatistics`の命令数で見てください。

写るのはゲーム表示です。スポナーの人型ホログラムやデバイスのアイコンのようなエディタ専用の表示と、3D UMGの看板は写りません。エディタ表示が要る場合は、ビューポート撮影（`CaptureEditorViewport`）に切り替えます（[TransparentIconCapture](TransparentIconCapture.md)）。

同じカメラで続けて撮っても、雲や露出の揺れで画面全体に小さな差分が出ます。明滅やアニメーションを数値で比べるときは、被写体の範囲だけを切り出して比べます。

もし被写体が写らない場合は、まず画角の外を疑ってみてください。カメラ位置は対象のboundsから計算して置きます。ただ、Niagaraのboundsには古いパーティクルが混ざることがあるので、アクタの位置を基準にします。

マテリアルやNiagaraを「作る → 置く → 撮る → 数値で見る」ループは、MCPだけで回せます。暗い背景と明るい背景を、近と遠で撮った4条件を同じカメラ値で揃えると、背景による見え方の差を見落としにくいです。

### 7. 「最高品質で」のような曖昧な依頼の進め方
形容詞のまま作り始めず、先に仕様を書きます。意図（何を・どの距離で）、状態（通常・危険・準備完了など、撮る状態の数だけ）、優先順位（近景の質感か遠景の視認性か）、色の意味、予算です。

あとは次のループを回します。

1. v1を作って撮影します（近・遠 × 暗・明、時間変化はコマ列）。
2. 数値ゲートにかけます（何も写っていない・時間変化なし・白飛び過多）。
3. 作り手とは別の評価役が評価項目（各0〜2点）で採点して、直しを「パラメータ名と値」で返します。
4. 直したら、前後を左右入れ替えて2回比較します。
5. 合格 + 3周で止めます。

数値ゲートがあれば、エディタが背面で止まっていて何も写っていない、といった状態を評価の前に止められます。評価役の「パラメータ名と値」の直しをそのまま入れると、合格に近づきます。比較の結果が順番によって割れる場合は、仕様に優先順位が無いことが原因になりがちです。

評価役は、前回の画像を見ないと、前の版にあった要素が消えたことに気付けません。数値ゲートは「何か写っている」だけでなく要素ごとの写りを見て、評価役には前回の画像も渡してあげましょう。それと、評価役は毎回新しい指摘を出すので、止める条件は先に決めておきます。残った指摘は人のレビューに回します。

UMGのようにMCPで画像にできないものは、要素を同じノードグラフのSurface版で撮り、配置は合成モックで評価します。このときは、本物の画面ではなくモックで見たことを書いておいてください。

### 8. ポストプロセスや画質別の見た目はMCPの撮影では確かめられない
v43.00〜v43.12の`SceneCaptureToolset.Capture`は、ブレンダブルのポストプロセスマテリアルを写しません。重みを1にしても同じ絵です。露出も画面と合わないので、明るさの測定には使えません。`AutomationLibrary.take_high_res_screenshot`とコンソールの`HighResShot`は画像が出ません。プレイヤーの基本メッシュも映らないので、アニメの見た目を見るのはアニメエディタです。

ポストプロセスを確認するなら、次のどれかになります。

- 重み・パラメータ・優先度・範囲を数値で読む（マテリアルの統計、ボリュームの優先度と範囲）。
- `CaptureAssetImage`でマテリアル単体を撮る。
- 人の目に頼る。

マテリアルを組み直した直後は前の版のまま写ることがあるので、数秒おいて撮り直してみてください。

また、エディタ上のノンルーメン（低・中画質）表示は、実機の明るさの判断には使えません。固定露出のポストプロセスボリューム内でエディタのGIをMediumにすると、空・太陽の値が30〜300のどれでも真っ白になり、同じ値の実機は暗くなります。明るさは「値を変えてPush → 実機で見る」で調整します。人が確認できない間も画素値だけに頼らず、測った値と人の目の判断が違ったら人の判断を採ってください。

ビューポートが「ゲームビュー（Gキー）」になっていると、コントロールリグの球や矢印などの編集用の表示が隠れます。`LevelEditorSubsystem.editor_set_game_view(False)`で戻せます。

画質をLowにしたままレベルを保存すると、画質別の出し分けの設定が混ざります。保存前に画質設定をEpic（最高）に戻して、確認のために手でオンにしたライトも残さないようにします。

## やりがちな失敗
- ビューモードをWireframeのまま作業を終える。
- 毎回違う視点で撮って「良くなった」と判断する。
- 数値が良くなったことを、見た目が良くなったと報告する。
- 「最高品質」を作り手の自己採点だけで判断して見落とす。止める条件を決めずに評価役の指摘を追い続ける。
- OSの合成キー入力でキャラクターを動かそうとする（v43.xまでは届きません。`InputToolset.ApplyInput`かVerseの`TeleportTo`を使います）。

## 関連
- [TransparentIconCapture](TransparentIconCapture.md)、[McpCapabilityMatrix](McpCapabilityMatrix.md)、[McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)
