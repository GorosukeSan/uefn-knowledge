# MCP で Widget Blueprint（UMG）を組む手順と落とし穴

> 要約: MCP（UMGToolSet / VerseFieldsToolset / MVVMToolset）で WBP に Verse フィールド・バインド・ボタンイベントを足す定型手順と、壊さないための注意。Verse から UMG を使う UI を AI に作らせるときに使う。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（節ごとに印を付ける。エディタでの観察が中心で、ボタン押下の実機確認は未実施）

## 問題 / 背景
- MCP で Verse フィールドを足しても digest に出ず Verse ビルドが 3506 で通らない、再起動後にフィールドが消える、という事象が繰り返し起きた。
- BP 派生ウィジェット（`UEFN_TextBlock` など）は直接追加できない。
- view event（ボタン → Verse event）の引数値は MCP から書けない。
- `CompileWidgetBlueprint` true・`BuildAll` 診断 0 でも、セッション開始時（保存時）の Validation で「不正なプロパティのオーバーライド」で落ちることがある。

## 解決策

### 1. Verse フィールド追加の定型
1. 着手前に WBP の `is_dirty` が false であることを確認（ユーザーの未保存変更を巻き込まない）。必要なら `.uasset` を退避。
2. `AddVerseField`
3. （ウィジェットを追加する場合）`AddWidget` → 必要なら `ReplaceWidgetWithTemplate`
4. `BindWidgetPropertyToVerseField` / `CreateViewBinding`
5. `UMGToolSet.CompileWidgetBlueprint`
6. `save_assets` → `is_dirty` false → AssetCheck エラーなし
7. `VerseToolset.BuildAll`（空配列）
8. プロジェクトの Verse ダイジェスト（`<Proj>-Assets.digest.verse`）に新フィールドが出たことを直接確認
- **MCP で新規作成した WBP** は、`EditorAppToolset.OpenEditorForAsset` で一度開いてから Compile → 保存 → BuildAll しないと、再起動後にフィールドが消えて 3506 になる（詳しくは 8）。
- v43.00 の観察にある「AddVerseField は成功しても公開されない」は、BuildAll を挟まず digest が古いままだったのを見誤ったもの。Compile の後に BuildAll を挟めば digest に反映される。既存 WBP は上の手順で足りる。新規作成 WBP だけは追加の手順が要る（未検証: 版と確かめた方法の記録が無い。03 の UMGAuthoringViaMCP と同じ扱い）。
- Widget 名と Verse フィールド名は同じ名前空間。衝突させない。
- **message 型のフィールドは、`AddVerseField` / `EditVerseField` で defaultValue を渡しても空のまま**（`ListVerseFields` で空。片側だけ確認（v43.00））。文言の既定値は MCP では入らない前提で、TextBlock の Text に直接書く（配置ごとに違うなら WBP を複製して焼き込む → [03_UI_Presentation/WorldSpaceWidgets](../03_UI_Presentation/WorldSpaceWidgets.md) の 5）か、人がエディタで入れる。Verse から実行時に書き込む形は、v43.00 で開き直したあとフィールドが型から消えて 3506 になったことがある（[03_UI_Presentation/UMGVerseFieldBinding](../03_UI_Presentation/UMGVerseFieldBinding.md) の 8）。

### 2. ウィジェット追加の回り道
- `UEFN_TextBlock` 等 BP 派生は `AddWidget` 不可 → `/Script/UMG.Image` を置いて `ReplaceWidgetWithTemplate(UEFN_TextBlock_C)` → `RenameWidget(newDisplayName)`。
- `UEFN_TextBlock` のクラスパスは `/Game/Valkyrie/UMG/UEFN_TextBlock.UEFN_TextBlock_C`。`UMGToolSet.ListWidgetClasses` にも `AssetToolset.FindAssets` にも出てこないので、このパスを直接渡す（片側だけ確認（v43.00））。
- パネルスロットの padding は、ウィジェットの `slot.padding` ではなくスロットのオブジェクト（`WidgetTree.Content.StackBoxSlot_0` など）に直接書く（片側だけ確認（v43.00））。
- SizeBox の `WidthOverride` / `HeightOverride`（と `bOverride_*`、Min/MaxDesired*）は `ObjectToolset.SetProperties` では許可リストで拒否される。Min/MaxDesired* を送ると「`'minDesiredWidth' is disabled by its EditCondition (bOverride_MinDesiredWidth)`」が返る（オンにする `bOverride_*` 側も書けない）。Python の `set_editor_property("b_override_width_override", …)` もプロパティが見つからず失敗した。UEFN Python の `SizeBox.set_width_override()` / `set_height_override()` なら設定できる（片側だけ確認（v43.00））。

```python
# 断片: SizeBox の幅・高さを UEFN Python で設定する（`size_box` は取得済みの SizeBox。MCP の SetProperties では拒否される）
import unreal

def set_size_box(size_box, width, height):
    size_box.set_width_override(width)
    size_box.set_height_override(height)
```

- `/Script/UMG.TextBlock` と `CommonTextBlock` は `AddWidget` で「class filter で除外」と拒否される。文字は上の `UEFN_TextBlock` の回り道で置く（片側だけ確認（v43.00））。
- Image の `ColorAndOpacity` は LinearColor をそのまま書く（`{"r":1,"g":1,"b":1,"a":0.75}`）。`SpecifiedColor` で包むと拒否される。キャンバスのスロットは `LayoutData` に `Anchors`（Minimum / Maximum）・`Offsets`（アンカーからの px）・`Alignment` をまとめて書くと、画面の隅に固定した HUD が組める（片側だけ確認（v43.00））。
- HorizontalBox は `ListWidgetClasses` に出ない → `StackBox`（Orient_Horizontal）。
- 共通ボタン派生のボタン同士の `ReplaceWidgetWithTemplate` は名前・スロット・view event（引数付き含む）・バインド・フォーカス参照を保ったまま置換できる。ツールが親処理の警告でエラーを返しても置換は完了している → 読み返して確認。Custom Button への置換は配線の作り直しが必要。
- 置換は「置換 → SizeBox で包む」の順。逆順だと一時オブジェクトに掛かりツリーが壊れた。壊したら `AssetTools.reload_asset` で未保存変更を捨てる。
- 見た目: 斜め帯は Image の shear、斜体風文字は skewAmount。
- `MoveWidget`（並べ替え）はスロットが作り直され、位置・大きさが消えるおそれがある。`SizeBox` の幅指定や `Spacer` は、プロジェクトのクラス制限・MCP の許可リストで拒否されることがあり、幅は透明な Image で作った例がある。v43.12 時点では UEFN の UMG に Retainer Box は無い（`ListWidgetClasses` で確認）。

### 3. バインド
- 変換付きバインドの `conversionName` は K2Node ならクラス名、関数なら関数名だけ（例 `MVVMK2Node_MakeBrushFromSoftTexture`）。フルパスだと変換なしで作られる。テクスチャ→Brush はこの K2Node でピン入力不要。
- `CreateViewBinding` の `conversionName` は省略できない（必須パラメータ）。変換なしの直結は `""` を渡す（message → TextBlock.Text はこれで作れた。片側だけ確認（v43.00））。
- 作り直しのつもりで同じバインドをもう一度 `CreateViewBinding` すると**重複して 2 本になる**（コンパイルは通る）。再実行するスクリプトは先に `ListWidgetViewBindings` で同じ宛先を探し、`RemoveWidgetViewBinding` で外す。
- 変換付きバインドは `ListWidgetViewBindings` の `sourcePath` が空に見えるが壊れていない（ソースは `savedPins`）。作り直さない。
- 変換関数のピン（反転 `FalseVisibility` など）は書けない → Verse 側に反転済み bool フィールドを用意する。
- 色の欄を `ColorAndOpacity` につなぐのは、ゲッターがあるためパスを作れず失敗する。つないだ後に欄を消すとつなぎが残ってコンパイルが通らないので `RemoveWidgetViewBinding` で外す。UI の entity に出るのは `message` の欄だけ（float の欄は出ない）ので、ちらつきは「文を空にする」で作る。スロットの位置は Verse の欄でバインドできないため、タッチ用の余白は「透明な詰め物を出し入れして StackBox の並びで押し出す」。

### 4. ボタン → Verse event（view event）
- 引数なし event の配線手順: `AddVerseField(type:"event")` → `MVVMToolset.CreateViewEventBinding(eventContext=<ボタン>, eventPropertyPath="OnButtonBaseClicked"（Custom Button は "OnButtonClicked"）, destinationContext=null, destinationPropertyPath=<event のフィールド名そのもの>)` → Compile。
- 作ったら `destinationPath` を読み、`bindingKind = Function` / `SelfContext` / `memberName = <event名>`（エディタで配線したものと同じ形）であることを確かめる。v43.10 以降の観察では複数の WBP でこの形になり、Compile・保存時 Validation も通った。
- 実行先が Property（`VerseFieldInternalVariable_<名>`）になったものは「イベントを生成できませんでした」でボタンが反応しない。v43.00 での失敗は内部変数名を実行先に渡したときのもの。`destinationPath` は `set_properties` で直せない（「could not be set」）ので、`MVVMBlueprintView_0.events` から外して作り直す（下の 5）。v43.00 での失敗が引数の違いによるのか UEFN 側の修正によるのかは切り分けられていない。
- 未検証: セッションでボタンを押して event が届くところまでは確認していない。最初の 1 件は実機で押して確かめ、だめなら下の複製方式に切り替える。
- **引数値（savedPins の defaultString）は MCP から書けない**（「could not be set」）。引数付き配線は、人が配線した WBP を `AssetTools.duplicate` で複製すると view event・ピン値ごと引き継がれ、`RenameWidget` / `EditVerseField` にも GUID で追従する。
- ボタン番号を event の int 引数 1 本にまとめる設計（`ButtonEvent(N)`）は複製方式と相性が良い。
- event 型フィールドは改名できない。
- 既存配線は `...MVVMBlueprintView_0` の `events` を `get_properties(["eventPath","destinationPath","savedPins"])` で読む（`ListWidgetViewEvents` は張れる候補一覧であって既存配線ではない）。
- Condition の実行先に `UserWidget.PlaySound` を使うとコンパイルで「条件を生成できませんでした」になる。SE は Audio Player で鳴らす。Condition を足した直後の int の変更は拾わないことがあるので、0.1 秒待ってから値を上げる。

### 5. 削除
- ウィジェットを消しても view event が残るとコンパイル失敗 → `ObjectTools.set_properties` で `MVVMBlueprintView_0.events` を残す分だけで書き戻す。バインドは `RemoveWidgetViewBinding`、フィールドは `RemoveVerseField`。
- **`RemoveVerseField` ではそのフィールドの View Binding は消えない。** 残ると WBP のコンパイルが「プロパティ パス … None が無効」で失敗する。フィールドを外す前後に `MVVMToolset.ListWidgetViewBindings` で探し、`RemoveWidgetViewBinding` で外す（片側だけ確認（v43.00））。
- 配線を壊したくない部品は削除せず、Collapsed の退避用パネルへ移す。

### 6. Validation でだけ落ちるプロパティ上書き
- 実績のある禁止上書き: ActionWidget の `DesignTimeKey` / `InputActions`、UniformGridPanel の `MinDesiredSlotWidth/Height`、共通ボタン派生のボタンの `OverrideDefaultHeight` / `ButtonHeight`。
- 対処: `ObjectTools.reset_properties` で既定値へ戻し、大きさは SizeBox・padding・Canvas スロットで出す（padding は検証に掛からない）。
- 完了判定にはセッション開始（保存時 Validation）まで含める。
- 検証落ちの前触れとして、ビルドエラーが「ウィジェットの新しいメンバーが見つからない」のとき、ウィジェットの新しい版が読み込まれる前に古い定義でビルドした可能性がある（後続のビルドで成功していた）。ビルド時刻とログを確かめる。

### 7. MCP で扱えない UMG 要素
- UMG アニメーションのトラック・キー（Render Transform のキーは読めもしない）。未検証（v43 以降で変わった可能性。Sequencer Toolset が追加された）
- WBP の画像取得: `CaptureAssetImage` は WBP 非対応。`SemanticSearchToolset.RenderToolset.RenderAsset` に WBP を渡すと画像で返る（v43.x の実測。[McpCapabilityMatrix](McpCapabilityMatrix.md)、[03_UI_Presentation/UMGAuthoringViaMCP](../03_UI_Presentation/UMGAuthoringViaMCP.md)）。デザイナー画面など WBP 以外の見た目はウィンドウキャプチャ（[VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)）。v44.00 での動作は未検証

### 8. MCP で作った WBP と Verse フィールド（v43.10〜v43.12 で復旧できた手順）
- **MCP で作った WBP は、エディタで開いてコンパイルし、再保存しないと `VerseClassFields` が `.uasset` に書かれない**。ビルドはそのときエディタのメモリ上のクラス情報で通るが、`.uasset` には `VerseClassSettings` / `VerseClassFields` が無い。UEFN を再起動すると起動時コンパイルが `3506 Unknown member <フィールド> in <WBP>` で失敗し、Verse クラスが placeholder のままレベルを読み込み、別 entity の `Serial size mismatch` で UEFN が落ちた。コンパイルは「未保存」扱いにならず保存対象にならない。
  - 復旧: Verse の参照側ファイルを一時的にプロジェクト外へ → UEFN 起動 → WBP を開いてコンパイル → `EditorAssetLibrary.save_asset(path, only_if_is_dirty=False)` → `.uasset` に `VerseClassFields` があることを確認 → ファイルを戻して BuildAll。直前の BuildAll が `3594`（struct のフィールドに `<internal>`）で失敗して `Rollback failed` が出ていたら、先に struct を class にする。
  - 予防: WBP を MCP で作ったら、その場で開いてコンパイル・保存する（Verse の参照を足す前に）。

```python
# 断片: 復旧: 開いてコンパイルした WBP を、変更なしでも強制的に保存する（エディタ内 Python）
import unreal

path = "/Game/MyProject/UI/WBP_Example"  # 自分の WBP のパスに置き換える
unreal.EditorAssetLibrary.save_asset(path, only_if_is_dirty=False)
```

`EditorAssetLibrary` は旧ライブラリで、[UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md) では非推奨とされている。ここでは UEFN で確かめた形のまま使う。

- **WBP のクラス既定値の変更**（`bIsFocusable` / `desiredFocusWidget` など）は、`ObjectToolset.SetProperties(<WBP>.Default__<WBP>_C)` で設定し、Compile → 保存する。
- **Verse フィールドを足したとき、`color` / `material` 型などの新しいフィールドは、ウィジェットを構築する箇所で初期値を入れる**（入れないと構築側で 3600）。アイコンを material のテクスチャパラメータにすると、円形クリップも material 側でできる。

## アンチパターン
- BuildAll を挟まず、digest を確認せずに Verse 側から新フィールドを参照する。
- 変換付きバインドを「sourcePath が空＝壊れている」と判断して作り直す。
- SizeBox で包んでから ReplaceWidgetWithTemplate する。
- Compile と BuildAll が通っただけで UI 作業完了とする。
- `RemoveVerseField` だけでフィールドを外し、View Binding を残す。

## 関連
- [03_UI_Presentation/UMGVerseFieldBinding](../03_UI_Presentation/UMGVerseFieldBinding.md)、[03_UI_Presentation/WorldSpaceWidgets](../03_UI_Presentation/WorldSpaceWidgets.md)、[VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)
