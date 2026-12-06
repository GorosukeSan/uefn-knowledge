# MCP で Widget Blueprint を組む

> 要約: MCP（UMGToolSet / ObjectTools / VerseFieldsToolset / MVVMToolset 等）で Widget Blueprint（WBP）を作る・配線するときの要点。BP 派生ウィジェットは「Image で置いて差し替え」、`set_properties` の `values` は JSON 文字列、Verse フィールドは Compile → 保存 → BuildAll を挟んでから Verse を書く、など。詳しい手順・失敗時の対処は [05_Tooling_AIWorkflow/McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md) が正。ここは UI 実装中に最低限守ることだけを置く。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（項目ごとに印を付けた）

## 問題 / 背景
- v43.12 時点では、MCP の `AddWidget` は BP 派生ウィジェット（UEFN_TextBlock を含む）を構築できない。
- Verse フィールドを足した直後は digest が古いままで、Verse 側から見えない（BuildAll を挟むまで）。
- 値の渡し方を間違えるとエラーにならず何も変わらない。

## 解決策

### 1. BP 派生ウィジェットは「Image で置いて差し替え」
- `/Script/UMG.Image` などで作り、`ReplaceWidgetWithTemplate` で目的の BP（UEFN_TextBlock、Loud 派生ボタン等）に置換し、`RenameWidget(newDisplayName)` する。
- SizeBox 等で包むのは**置換の後**（包んだ後に置換すると一時オブジェクトに掛かってツリーが壊れた）。
- ツールが親処理の警告でエラーを返しても置換は完了していることがある。読み返して確認する。壊したら `AssetTools.reload_asset` で未保存変更を捨てて戻す。
- Widget 名と Verse フィールド名は同じ名前空間。同名にしない。
- `UEFN_TextBlock` のクラスパスは `/Game/Valkyrie/UMG/UEFN_TextBlock.UEFN_TextBlock_C`。ListWidgetClasses にも FindAssets にも出ないので直接指定する（片側だけ確認（v43.00、エディタのみ）。詳細は [McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md) の 2）。

### 2. プロパティ設定
- `ObjectTools.set_properties` の `values` は **JSON 文字列**で渡す。オブジェクトで渡すとエラーにならず false が返り、何も変わらない。

正:
```json
{"values": "{\"bScrollEnabled\": true}"}
```
誤（false が返り、何も変わらない）:
```json
{"values": {"bScrollEnabled": true}}
```
- 1 つ目（`values` に JSON の文字列）が正しい形。2 つ目（オブジェクトをそのまま渡す）は false が返り、何も変わらない。
- プロパティ名は `list_properties` が返す camelCase。
- `UEFN_TextBlock_C` のスクロールは、詳細パネルの表示では `scroll_enabled` だが、`ObjectToolset.SetProperties` では `bScrollEnabled`（`ScrollEnabled` は no such property）。Python の `WidgetBlueprint.widget_tree` は取れないので、`<WBP>:WidgetTree.<ウィジェット名>` の refPath に ObjectToolset で書く。文字を枠で切り取る（スクロールさせる）には、文字と親の箱を Fill（横いっぱい）にする（片側だけ確認（v43.10、エディタのみ））。
- Python で `widget_style.get_editor_property('normal')` のように取ったブラシは参照で共有される。同じ style に別の値を書くと一緒に変わるので、元の値を退避するなら style を取り直す（片側だけ確認（v43.10、エディタのみ））。
- 見た目を変えたら、その見た目のために入れていた補正も外す。ボタンの影を消したら、影の分だけ文字を下げていた余白（上 6〜12）と文字の影（2px）が残り、文字が約 8.5px 下にずれた（確認済み（v43.10、エディタと実機））。

### 3. Verse フィールドは「Compile → 保存 → BuildAll」を挟んでから Verse を書く
- Verse フィールドが生成クラス・digest に出ないときの手順は [UMGVerseFieldBinding](UMGVerseFieldBinding.md) の 7b（WBP をアセットエディタで開いてから Compile → 保存 → BuildAll）に一本化している。
- ここでの観察（未検証: 版と確かめた方法の記録が無い）: 既存 WBP に `AddVerseField` して Compile → 保存 → **BuildAll** を挟んだら digest に反映された。BuildAll を挟まずに古い digest を見ると、成功を返しても反映されていない（3506 で落ちる）ように見える。この「見誤り」は BuildAll の抜けの話で、7b の「開く」手順の話とは別。
- digest にフィールドが出たことを確認してから Verse 側を書く。
- 新規作成した WBP は `OpenEditorForAsset` を含む追加手順が要る（[McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md) の 1）。
- texture 型の既定値は `EditVerseField(newDefaultValue)` で入れる。
- message 型の既定値は MCP から入れても空のまま（片側だけ確認（v43.00、エディタのみ））。配置ごとの固定の文言は、WBP を複製して TextBlock に直接書く（[WorldSpaceWidgets](WorldSpaceWidgets.md) の 5）。v43.00 では、開き直したあと Verse フィールドが生成クラスから消えて 3506 になったことがある（[UMGVerseFieldBinding](UMGVerseFieldBinding.md) の 8）。
- Verse フィールドを外すときは `RemoveVerseField` の前後に `ListWidgetViewBindings` / `RemoveWidgetViewBinding` で View Binding も外す。残ると「プロパティ パス … None が無効」（日本語表示のエディタでの文言）でコンパイルに失敗する（片側だけ確認（v43.00、エディタのみ））。

### 4. View Binding / View Event
- 変換付きバインディングは `sourcePath` が空に見えるが壊れていない（`savedPins` を読む）。
- 変換指定は `CreateViewBinding` の `conversionName` に、K2Node はクラス名、関数は関数名。テクスチャ → Brush は `MVVMK2Node_MakeBrushFromSoftTexture`。
- ボタン → Verse イベント（引数なし event）: `AddVerseField(type=event)` → `CreateViewEventBinding(eventPropertyPath="OnButtonBaseClicked"（Custom Button は `"OnButtonClicked"`。[McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md) の 4）, destinationContext=null, destinationPropertyPath="<event のフィールド名そのもの>")` → Compile。これでエディタで配線したときと同じ Function 形（SelfContext）になる。
  - 実行先に内部変数名 `VerseFieldInternalVariable_<名>` を渡すと Property 扱いになり、ボタンが反応しない。
  - 未検証: 実機でボタンを押して event が届くところまでは確認していない。
- 引数付き event の引数値は MCP から書けない。配線済み Widget を `AssetTools.duplicate` すると view event とピン既定値ごと引き継がれ、`RenameWidget` にも追従する。
- 既存配線は BlueprintView の `events` 要素を `get_properties(["eventPath","destinationPath","savedPins"])` で読める（`ListWidgetViewEvents` は張れる候補の一覧）。
- 配線の作り直し・削除の手順は [McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md) の 4・5。

### 5. MCP でできないこと（v43.00 前後の記録。項目ごとに版を書く）
- ボタンごとの `navigation` の生成（版の記録が無い）。
- bool → Visibility の false = Hidden への変換ピン（v42 の記録）。
- Widget アニメーションのトラック編集（WidgetAnimationToolset に Sequencer 系が無い。v42 の記録）。
- Widget Blueprint の `CaptureAssetImage`（v43.10 では `RenderToolset.RenderAsset` で WBP を画像にできる。[05_Tooling_AIWorkflow/McpCapabilityMatrix](../05_Tooling_AIWorkflow/McpCapabilityMatrix.md) の UMG）。
- 未検証（v43 以降で変わった可能性）: v43.00 で Sequencer ツールセット・画像を返すツール等が追加された。上の「できない」とした残りの項目は再確認する。

### 6. UMG を MCP で組むときの追加の癖（片側だけ確認（v43.10〜v43.12、エディタのみ））
- `AddWidget` は `UEFN_TextBlock` を直接受け付けない。Image を足して `ReplaceWidgetWithTemplate(/Game/Valkyrie/UMG/UEFN_TextBlock.UEFN_TextBlock_C)` → `RenameWidget`。
- 色の欄を `ColorAndOpacity` につなぐのは、ゲッターがあるためパスを作れず失敗する。つないだ後に欄を消すと、つなぎが残ってコンパイルが通らないので `RemoveWidgetViewBinding` で外す。
- UI の entity に出るのは message の欄だけ（float の欄は出ない）。ちらつきは「文を空にする」で作る。スロットの位置は Verse の欄でバインドできないので、タッチ用の余白は「透明な詰め物を出し入れして StackBox の並びで押し出す」。
- MCP で作った WBP は、エディタで開いてコンパイル・再保存しないと `VerseClassFields` が .uasset に書かれない（[UMGVerseFieldBinding](UMGVerseFieldBinding.md) の 11）。
- 押せない・ずれる・綴りの食い違いは [UMGHitTestAndLayout](UMGHitTestAndLayout.md)。

## アンチパターン
- MCP の成功レスポンスだけを見て、BuildAll を挟まずに Verse を書き始める（digest 未反映でビルドエラー）。
- `CreateViewEventBinding` の実行先に内部変数名を渡す（Property 扱いで動かない）。
- `set_properties` にオブジェクトを渡し、false を見落とす。
- 引数付き event の配線を毎回手作業で作る（複製で引き継ぐ）。

## 関連
- [05_Tooling_AIWorkflow/McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md)
- [UMGHitTestAndLayout](UMGHitTestAndLayout.md)
