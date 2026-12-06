# MCP の画像取得で配置と見た目を検証する

> 要約: `SceneCaptureToolset.CaptureEditorViewport` とビューモード切り替え、`SceneTools.trace_world` で配置や見た目を固定条件で撮り比べ、レビューを事実ベースで書く方法。MCP でレベルを組んだ後の確認と、見た目改善の依頼に使う。v43.00 で追加されたシーンキャプチャ Toolset（オフスクリーン撮影）の性質は 6。背景透過のアイコンを撮るときは [TransparentIconCapture](TransparentIconCapture.md)。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（2 のビューモードの値と 5 の入力は v44.00 の MCP 実行で確認。そのほかは v43.00〜v43.12 のエディタ・実機での観察で、節ごとに印を付ける）

## 問題 / 背景
- 数値の読み戻しだけでは、壁の向き・めり込み・床からの浮きなどを見落とす。
- 撮るたびにカメラ条件が違うと、前後比較にならない。
- ポリゴン数やビルド成功を見た目の合否と混同しやすい。

## 解決策

### 1. 撮影
- `SceneCaptureToolset.CaptureEditorViewport`: 引数なしは今のカメラ（FOV 90 透視）。`captureTransform` を渡すとビューポートを動かさずに任意位置から撮れる。annotations でグリッド・ラベルを重ねられる。
- v44.00 のツール定義では、引数は `captureTransform` / `annotations` / `bShowUI`（false で移動ギズモや選択の枠を消す、と説明されている）/ `viewportId` で、解像度の引数は無い。`EditorAppToolset` に `CaptureViewport` という名前のツールは無い。撮れた画像はビューポートと同じ大きさだった（v44.00 の MCP 実行）→ ビューポートが横長なら撮った後で切り出す。
- 三面図相当（真上・真横・正面）を同じ値で撮り、変更前後を比較する。距離の目安は対象半径 R に対して `D ≈ R × 1.3`。真上は yaw 0 に揃えないと画像が回転する。
- 真上からは屋根しか写らないことが多い → 出入口付近からも撮る。
- 被る参考アクタは撮影中だけ `set_actor_hidden`。
- 床の高さは `SceneTools.trace_world` で下向きに測る。複製配置の前に、各点から床までの距離が同じか確かめる。

![入口と、中に柱と箱がある屋根の無い小部屋を、真上・真横・正面（入口側）から同じ距離で撮った 3 枚](../../../../assets/uefn/05_Tooling_AIWorkflow/VisualReviewWithMcpCapture/threeview.webp)

*屋根の無い部屋の例。真上では中の柱と箱の位置、正面（入口側）では入口が分かり、真横からは壁しか写らない → 1 方向だけでは見落とす。*

### 2. ビューモード
- `SetViewportViewMode("VMI_Lit" / "VMI_Unlit" / "VMI_Clay" / "VMI_Wireframe")` など。値は EViewModeIndex の名前で、一覧はツール定義（MCP の `describe_tools`）に載っている。v44.00 では `VMI_Lit_Wireframe` は一覧に無く、渡すとエラーになる（確認済み（v44.00 のツール定義・MCP 実行））。
- 名前と表示名がずれている: `VMI_Wireframe` の表示名は「CSG Wireframe」、`VMI_BrushWireframe` の表示名が「Wireframe」（v44.00 のツール定義）。
- 見え方: `VMI_Lit` は陰影で形と内側が分かる。`VMI_Unlit` は陰影が無く、同じ色の面が 1 枚の板に見える → 形の確認に使わない。`VMI_Clay` は白い面にワイヤーが重なる。`VMI_Wireframe`（表示名 CSG Wireframe）は背景が黒になり、奥の線まで透ける → 線が混むので対象に寄って使う。
- v44.00 のツール一覧に、今のビューモードを取得するツールは無い（ShowFlag には `GetShowFlag` / `SetShowFlag` がある）→ 終わったら必ず `VMI_Lit` に戻し、`SetShowFlag` で変えた表示も元に戻す。

![入口と、中に柱と箱がある小部屋を、同じカメラ値で 4 つのビューモードで撮った比較。左上 VMI_Lit、右上 VMI_Unlit、左下 VMI_Clay、右下 VMI_Wireframe](../../../../assets/uefn/05_Tooling_AIWorkflow/VisualReviewWithMcpCapture/viewmodes.webp)

*同じ `captureTransform` でビューモードだけを変えた 4 枚のうち、Unlit だけ内側の柱と箱が見分けられない（v44.00）。*

### 3. MCP で撮れないもの
- エディタのシーンキャプチャ（SceneCaptureToolset の Capture）には、**3D UMG の看板（WBP の `_entity`）が写らない**（片側だけ確認（v43.00 エディタ））。看板の見た目はプレイ中のクライアントのスクリーンショットで確かめる（下の 5）。撮るまではレビュー記録で「未検証」に分ける。
- `CaptureAssetImage` は 256px 固定角で Widget BP 非対応。WBP の画像は `RenderToolset.RenderAsset` に WBP を渡せば得られる（v43.x の実測。[McpCapabilityMatrix](McpCapabilityMatrix.md)、[03_UI_Presentation/UMGAuthoringViaMCP](../03_UI_Presentation/UMGAuthoringViaMCP.md)）。UMG デザイナーの画面などはウィンドウキャプチャで代替（規約は [AutomationToolSecurity](AutomationToolSecurity.md)）。
- 「画像を返すツール」のほかの撮影手段は、v43 以降で増えた可能性がある（未検証）。

### 4. レビューの書き方
- 最初に「読ませたいもの 3 つ・避けたい読まれ方 3 つ」と視聴距離・端末を確認する。
- 問題を 位置 / 形 / つながり / 密度 / 材質 / 光 / カメラ / UI に分類し、「どこの何がどうなっているか」で書く。
- 記録は「画像から分かること（事実）/ 推測 / 好み / 未検証」を分ける。
- 変更は 1 回に 1 つ、同じカメラ値で撮り直す。ライティングで形は直らない。
- ポリゴン数・ビルド成功を見た目の合否と読み替えない。最終判断はユーザー。
- 記録に画像を貼らず、カメラ値・ビューモード・結果を文章で残す（再現できる）。

### 5. プレイ中のクライアントを撮る（片側だけ確認（v43.00 エディタ。入力は v44.00 MCP））
- MCP でプレイセッションを起動したあと（[McpConnectionAndCallSafety](McpConnectionAndCallSafety.md) の「プレイセッション」）、Fortnite クライアントの画面は OS 側の画面キャプチャ（ウィンドウ単位のスクリーンショットのツール）で撮れる。3D UMG の看板の文字もこれで確かめられた。
- 画面キャプチャのツールの許可は、アプリ名 `FortniteClient-Win64-Shipping.exe` を指定すると取れる（`Fortnite` では見つからない）。
- キャラクターを動かすときは `InputToolset.ApplyInput` を使う。`SessionToolset.ListClients` の clientId を渡すと、プレイセッションのクライアントにキーが届く（SpaceBar でジャンプ、W で前進。位置は `FortPlayerToolset.GetLocalPlayerState` で確かめられる。片側だけ確認（v44.00 MCP））。詳細は [McpCapabilityMatrix](McpCapabilityMatrix.md) の「プレイヤーの入力」。v43.x までは OS の合成キー入力（ウィンドウへのキー送信）がクライアントに届かなかったので、Verse の `TeleportTo` で動かした。
- 決まった場所から撮るときは、Verse でプレイヤーを `TeleportTo` で動かすほうが再現しやすい。撮影用に「一定間隔で各地点へテレポートしてログを出す」component を一時的に置き、ログの時刻に合わせて撮る。撮り終えたら外す。
- `SceneCaptureToolset.CaptureGameViewport` はクライアントにルーティングできず、`BeaconClientsToolset.ListClients` のクライアントは 0 件だった（v43.00 のプレイテスト。片側だけ確認（v43.00 実機））。プレイ中の画面は上の画面キャプチャで撮る。

### 6. シーンキャプチャ（オフスクリーン撮影）の性質（片側だけ確認（v43.00 エディタ））
- `SceneCaptureToolset` の撮影はビューポートを動かさずに撮れる。Lit / BaseColor / HDR は使えるが、**ShaderComplexity は空の画像**になる。マテリアルの負荷は `MaterialToolset.GetStatistics`（命令数）の数値で見る。
- 写るのは**ゲーム表示**。エディタ専用の表示（スポナーの人型ホログラム、デバイスのアイコンなど）と 3D UMG の看板は写らない。エディタ表示が要るときはビューポート撮影（`CaptureViewport`）に切り替える（[TransparentIconCapture](TransparentIconCapture.md)）。
- 同じカメラで続けて撮っても、雲や露出の揺れで**画面全体に小さな差分**が出る。時間変化（明滅・アニメーション）を数値で比べるときは、被写体の範囲だけを切り出して比べる。
- 被写体が写らないときは、まず画角の外を疑う（Niagara が写らなかった原因はカメラ位置だった）。カメラ位置は対象の bounds から計算して置く。Niagara の bounds には古いパーティクルが混ざることがあるので、アクタの位置を基準にする。
- マテリアル・Niagara を「作る → 置く → 撮る → 数値で見る」ループは MCP だけで回せた。暗い背景・明るい背景 × 近・遠の 4 条件を同じカメラ値で撮ると、背景依存の見え方の差を見落としにくい。

### 7. 「最高品質で」のような曖昧な依頼の進め方（片側だけ確認・v43.00）
- 形容詞のまま作らない。作る前に仕様を書く: 意図（何を・どの距離で）、**状態**（通常・危険・準備完了など、撮る状態の数だけ）、**優先順位**（近景の質感か遠景の視認性か）、色の意味、予算。
- ループ: v1 → 撮影（近・遠 × 暗・明、時間変化はコマ列）→ 数値ゲート（何も写っていない・時間変化なし・白飛び過多）→ **作り手とは別の評価役**が評価項目（各 0〜2 点）で採点し、直しを「パラメータ名と値」で返す → 直す → 前後を左右入れ替えて 2 回比較 → **合格 + 3 周で止める**。
- 数値ゲートだけで、何も写っていない状態（例: エディタが背面で止まっていた）を評価前に止められる。評価役の「パラメータ名と値」の直しをそのまま入れると、合格に近づく。比較の結果が順序によって割れるときは、仕様に優先順位が無いのが原因のことが多い。
- 評価役は前回の画像を見ないと**退行（前の版にあった要素が消えた）**に気付けない。数値ゲートは「何か写っている」だけでなく要素ごとの写りを見る。評価役には前回の画像も渡す。
- 評価役は毎回新しい指摘を出すので、止める条件を先に決める。残りの指摘は人のレビューに回す。
- UMG のように MCP で画像化できないものは、要素を同じノードグラフの Surface 版で撮り、配置は合成モックで評価する（見た目が本物と違う可能性を明記する）。

### 8. ポストプロセスや画質別の見た目は MCP の撮影では確かめられない（片側だけ確認（v43.00〜v43.12 エディタ））
- `SceneCaptureToolset.Capture` は、ブレンダブルのポストプロセスマテリアルを写さない（重みを 1 にしても同じ絵）。ポストプロセスの露出も画面と合わず、明るさの測定には使えない。`AutomationLibrary.take_high_res_screenshot` とコンソールの `HighResShot` は画像が出なかった。プレイヤーの基本メッシュもシーンキャプチャに映らない（アニメの見た目の確認はアニメエディタで）。
- ポストプロセスの確認は、(a) 重み・パラメータ・優先度・範囲を数値で読む（マテリアルの統計、ボリュームの優先度と範囲）、(b) `CaptureAssetImage` でマテリアル単体を撮る、(c) 人の目に頼る、のいずれか。マテリアルを組み直した直後は前の版のまま写ることがあるので、数秒おいて撮り直す。
- **エディタ上のノンルーメン（低・中画質）表示は、実機の明るさの判断に使えない**。固定露出のポストプロセスボリューム内で、エディタの GI を Medium にすると、空・太陽の値（30〜300 のどれ）に関係なく真っ白になり、同じ値の実機は暗かった。明るさは「値を変えて Push → 実機で見る」で調整する。人が確認できない間は、AI が測れる値（画素値）だけに頼らず、人の判定を最終にする。測った値と人の目の判断が違ったら、人の判断を採る。
- ビューポートが「ゲームビュー（G キー）」だと、コントロールリグの球・矢印など編集用の表示が隠れて見えない。`LevelEditorSubsystem.editor_set_game_view(False)` で戻す。
- 画質を Low にしたままレベルを保存すると、画質別の出し分けの設定が混ざる。保存前に画質設定を Epic（最高）に戻す。手でライトをオンにして確認した状態を残さない。

## アンチパターン
- ビューモードを Wireframe のまま作業を終える。
- 毎回違う視点で撮って「良くなった」と判断する。
- 数値改善を見た目改善と報告する。
- 「最高品質」を作り手の自己採点だけで判断する（見落としが出る）。止める条件を決めずに評価役の指摘を追い続ける。
- OS の合成キー入力（ウィンドウへのキー送信）でキャラクターを動かそうとする（v43.x までは届かなかった。`InputToolset.ApplyInput` か Verse の `TeleportTo` を使う）。

## 関連
- [TransparentIconCapture](TransparentIconCapture.md)、[McpCapabilityMatrix](McpCapabilityMatrix.md)、[McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)
