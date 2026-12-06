# ワールド空間のウィジェット（3D UMG・プレイヤー別表示）

> 要約: ワールド空間に吹き出し・看板・名札を UMG で出すとき、特に「特定のプレイヤーにだけ見せる」ときの要点。`<WBP名>_entity` はスケール 1 だと極小、`SetPresentableToPlayers` は親に加える前に呼ぶ、配置ごとに固定の文言は WBP を分けて焼き込む、event フィールドを持たせると `_entity` が生成されない、など。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（項目ごとに印を付けた）

## 問題 / 背景
- WBP から生成される 3D 用 entity クラス（`<WBP名>_entity`）はスケール 1 だと極小。
- プレイヤー別表示（`SetPresentableToPlayers`）を `AddEntities` の後に呼ぶと 1 フレームだけ全員に見えた、という観察がある（呼び順は要確認。正本は [02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md) の 3）。
- レベル配置の entity では `SetPresentableToPlayers` が効かなかった観察がある。

## 解決策

### 1. サイズは entity のスケールで決める
- 3D UMG の大きさは entity のスケールで決まる（例: 吹き出しは 1 では小さすぎ、一覧板は 10 程度）。生成時のスケールを `@editable` で持たせる。
- 目安: **1200×700 の WBP はスケール 1 で約 31cm × 18cm**（ウィジェットの bounds。スケール 16 で約 5.0m × 2.9m）。**原点は右上の角**なので、中央に置きたいときは位置をずらす（片側だけ確認（v43.00、エディタのみ））。
- 吹き出しを UMG でなくメッシュ（板メッシュ + 生成したマテリアルインスタンス）で作る選択肢もある（[MaterialParametersFromVerse](MaterialParametersFromVerse.md)）。

### 2. プレイヤー別表示は「生成 → SetPresentableToPlayers → AddEntities」を既定にする
- 表示相手ごとに entity を実行時生成し、**親に加える前に** `SetPresentableToPlayers(option{array{Player}})` を呼ぶのを既定にする。
- 呼ぶ順序（要確認）: 「後に呼ぶと 1 フレームだけ全員に見える」は 1 件の観察だけで、`AddEntities` の後に呼ぶ実装も複数ある。前に呼ぶ形は安全側なので、迷ったら前に呼ぶ。根拠・食い違いの詳細と、引数の意味・効果指定子は [02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md) の 3 が正本。
- 効果指定子が無い（no_rollback 相当）ので、`if` の条件や `<transacts>` の関数の中では呼ばない（[01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md) の 6）。
- 途中参加者にも出す必要がある場合、`false`（全員）ではなく常に対象一覧を明示して渡す。

```verse
# 断片
ShowSignFor(Player:player, Parent:entity):void =
    Sign := info_sign_entity{}                            # WBP から生成される <WBP名>_entity
    Sign.SetPresentableToPlayers(option{array{Player}})   # entity の拡張関数。親に加える前に呼ぶ
    Parent.AddEntities(array{Sign})
```
- 呼ぶ側は、イベントのハンドラや `OnBeginSimulation` など、見せたい相手が決まったところ。`info_sign_entity` は WBP から生成される型なので、型チェックはできず断片のまま。

#### 見せる相手ごとの書き方（断片）
```verse
# 断片: 親に加える前に呼ぶのは共通。引数だけが変わる
Sign.SetPresentableToPlayers(option{array{Player}})   # 1 人だけ
Sign.SetPresentableToPlayers(option{Players})          # 複数人（Players:[]player）。途中参加者にも出すなら、参加のたびに対象一覧を作り直して渡す
Sign.SetPresentableToPlayers(false)                    # 全員
```
- 1 人だけ: そのプレイヤー専用の表示（名札、個人向けの案内）。複数人: チームなど。全員: 引数を `false` にする。途中参加者に出す必要があるときは `false` ではなく対象一覧を渡す（上の注意）。
- `SetPresentableToPlayers` は component ではなく **entity** に対して呼ぶ（`(Entity:entity).SetPresentableToPlayers(Players:?[]player):void`、digest（v43.00））。`false` = 全員に表示、空配列 = 誰にも表示しない。

### 3. レベル配置 entity には効かない問題（未検証（v43 以降で変わった可能性））
- v42 までの観察では `SetPresentableToPlayers` はレベル配置の entity には効かず、`AddEntities` で実行時に追加した entity にだけ効いた。そのため判定用メッシュや VFX まで実行時生成していた。
- v43.00 で複数 entity での不整合が修正された（未検証: 出どころ（リリースノートか実機か）の記録が無い）。レベル配置 entity で効くようになっていれば、実行時生成の回り道は不要になる可能性がある。

### 4. ビルボード
- UE5 の Widget Component（全員同じ見た目・向き）と違い、プレイヤー別の entity なら向きを個別に制御できる。
- 水平ビルボード: カメラ（プレイヤー）方向ベクトルの縦成分を捨て、`MakeShortestRotationBetween` で回転を作って毎フレーム設定する。コード例は付けていない（`<WBP名>_entity` を使うので型チェックできず、方向ベクトルの取り方も場面で変わる）。

### 4b. Verse フィールドが生成クラスに出ないとき
- 手順は [UMGVerseFieldBinding](UMGVerseFieldBinding.md) の 7b に一本化している（WBP をアセットエディタで開いてから Compile → 保存 → BuildAll）。7b の観察は、v43.00 の実機でその手順でフィールドが出た、というもの（片側だけ確認（v43.00、実機のみ））。

### 5. 配置ごとに文言が違うだけなら、WBP を分けて文言を焼き込む
- 看板のように「配置ごとに固定の文言・色が違うだけ」なら、Verse から WBP の Verse フィールドへ書き込まない。Verse フィールドと View Binding を外した土台の WBP を 1 つ作り、それを複製して TextBlock の Text と色を WBP 側に直接設定する。看板 entity はそれぞれの `<WBP名>_entity` で置く。
- 理由: v43.00 で、Verse から書き込むために WBP に持たせた Verse フィールドが、プロジェクトを開き直したあと生成クラス（`<WBP名>` と `<WBP名>_entity` の両方）から消え、書き込むコードが 3506（Unknown member）になった。WBP のコンパイル・保存・`EditVerseField`・`AddVerseField`・開き直しのどれでも戻らなかった（片側だけ確認（v43.00、エディタのみ）。[UMGVerseFieldBinding](UMGVerseFieldBinding.md) の 8）。この記録に、WBP をアセットエディタで開く手順は書かれていない。開いてから Compile → 保存 → BuildAll する手順は 7b に別の観察としてある。7b の手順を試す前提なら焼き込みは必須ではない（未検証: 焼き込む方式と 7b の手順のどちらが安定かは比べていない）。
- WBP の `_entity` クラスの entity には、エディタで文言を書く口が無い（EntityToolset の component プロパティにも ObjectToolset にも出ない。片側だけ確認（v43.00、エディタのみ））。message 型フィールドの既定値も MCP からは入らない。この点でも、文言は WBP 側に持たせる方が扱いやすい。
- 実行時に文言を変える必要がある表示（スコア、残り時間など）は、2D の UI（player_ui）か、メッシュ＋マテリアル（[MaterialParametersFromVerse](MaterialParametersFromVerse.md)）を先に検討する。
- 焼き込んだ 3D UMG の看板は、プレイ中に文字まで表示された（片側だけ確認（v43.00、実機のみ））。ただし長いタイトルは右端で切れ、本文は 3〜4 行目より下が看板の外にはみ出して切れた。文字サイズと WBP の大きさは、いちばん長い文言で確かめて決める。
- エディタのシーンキャプチャには 3D UMG が写らないので、見た目の確認はプレイ中に行う（[05_Tooling_AIWorkflow/VisualReviewWithMcpCapture](../05_Tooling_AIWorkflow/VisualReviewWithMcpCapture.md)）。

### 5b. 開いた直後のビルドが失敗したら保存しない
- プロジェクトを開いた直後の Verse ビルドが失敗すると、その型を使う entity は仮の型（placeholder）で読み込まれ、位置・回転・スケールがずれて見える。この状態で保存しない。保存せずに開き直すと元に戻った（片側だけ確認（v43.00、エディタのみ）。[05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)）。

### 6. event フィールドを持たせない
- event 型の Verse フィールドを持つ WBP は `_entity` クラスが生成されなくなる（未検証: 版と確かめた方法の記録が無い。[UMGVerseFieldBinding](UMGVerseFieldBinding.md) の 7 も同じ）。3D 用の WBP は表示専用にする。

## アンチパターン
- 理由なく `AddEntities` の後に `SetPresentableToPlayers` を呼ぶ（1 フレーム全員に見えたという観察がある。要確認。前に呼ぶ形なら問題が起きない）。
- 3D 用 WBP にボタンイベントを足して `_entity` クラスが消える。
- 配置ごとの固定の文言を、Verse から WBP の Verse フィールドへ書き込む（開き直したあとフィールドが消えて 3506 になることがある）。

## 関連
- [02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md)
- [MaterialParametersFromVerse](MaterialParametersFromVerse.md)
- [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)
