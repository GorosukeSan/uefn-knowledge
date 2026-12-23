# MCP で Widget Blueprint（UMG）を組む手順と落とし穴

> 要約: MCPでAIにWidget Blueprintを組ませたら、ビルドが通らない、再起動でフィールドが消える、という人向けに、手順と壊さないための注意をまとめました。
> 対象: UEFN v43.12（「v44.10 での違い」はツール一覧と digest の確認） ／ 確かさ: 片側だけ確認（節ごとの内訳は「確認したこと」。エディタでの観察が中心で、ボタン押下の実機確認は未実施）

## こんなことで困ります
MCPでVerseフィールドを足したのにdigestに出ず、Verseビルドが3506で通らないことがあります。再起動したらフィールドが消えていた、ということも繰り返し起きました。

ほかにも、`UEFN_TextBlock`などのBP派生ウィジェットは直接追加できません。ボタンからVerse eventへ送る引数の値も、MCPからは書けません。

それから、`CompileWidgetBlueprint`がtrueで`BuildAll`の診断が0でも安心できません。セッション開始時（保存時）のValidationで、「不正なプロパティのオーバーライド」となって落ちることがあるんです。

## 手順と注意

### 1. Verseフィールド追加の定型
追加するときは、次の順番で進めます。

1. 着手前に、WBPの`is_dirty`がfalseであることを確認します（ユーザーの未保存の変更を巻き込まないためです）。必要なら`.uasset`を退避します。
2. `AddVerseField`を呼びます。
3. ウィジェットを追加する場合は、`AddWidget`のあと、必要なら`ReplaceWidgetWithTemplate`を使います。
4. `BindWidgetPropertyToVerseField`か`CreateViewBinding`でつなぎます。
5. `UMGToolSet.CompileWidgetBlueprint`でコンパイルします。
6. `save_assets`で保存し、`is_dirty`がfalseで、AssetCheckエラーがないことを見ます。
7. `VerseToolset.BuildAll`を空配列で呼びます。
8. プロジェクトのVerseダイジェスト（`<Proj>-Assets.digest.verse`）に、新しいフィールドが出たことを直接確認します。

MCPで新しく作ったWBPは、ひと手間多いです。`EditorAppToolset.OpenEditorForAsset`で一度開いてから、Compile → 保存 → BuildAllと進めてください。これを飛ばすと、再起動後にフィールドが消えて3506になります（詳しくは8）。

v43.00では「AddVerseFieldは成功しても公開されない」ように見えたことがありました。これは、BuildAllを挟まず古いdigestを見ていたための見誤りです。CompileのあとにBuildAllを挟めばdigestに反映されるので、既存のWBPは上の手順で足ります。新しく作ったWBPだけは、追加の手順が必要です。

もう1つ、Widget名とVerseフィールド名は同じ名前空間です。衝突しない名前にしてください。

message型のフィールドは、`AddVerseField`や`EditVerseField`でdefaultValueを渡しても空のままです（`ListVerseFields`で見ると空です）。文言の既定値はMCPでは入らない、と考えておきましょう。

代わりに、TextBlockのTextへ直接書くか、人がエディタで入れます。配置ごとに文言が違うなら、WBPを複製して焼き込みます（[03_UI_Presentation/WorldSpaceWidgets](../03_UI_Presentation/WorldSpaceWidgets.md)の5）。Verseから実行時に書き込む形は、v43.00で開き直したあとにフィールドが型から消え、3506になったことがあります（[03_UI_Presentation/UMGVerseFieldBinding](../03_UI_Presentation/UMGVerseFieldBinding.md)の8）。

### 2. ウィジェット追加の回り道
`UEFN_TextBlock`などのBP派生は`AddWidget`できないので、少し回り道をします。`/Script/UMG.Image`を置いて`ReplaceWidgetWithTemplate(UEFN_TextBlock_C)`で置き換え、`RenameWidget(newDisplayName)`で名前を付けます。

クラスパスは`/Game/Valkyrie/UMG/UEFN_TextBlock.UEFN_TextBlock_C`です。`UMGToolSet.ListWidgetClasses`にも`AssetToolset.FindAssets`にも出てこないので、このパスを直接渡してください。`/Script/UMG.TextBlock`と`CommonTextBlock`も「class filterで除外」と拒否されるので、文字はこの方法で置きます。

パネルスロットのpaddingは、ウィジェットの`slot.padding`に書くのではありません。`WidgetTree.Content.StackBoxSlot_0`のような、スロットのオブジェクトに直接書きます。

SizeBoxの`WidthOverride`と`HeightOverride`（と`bOverride_*`、Min/MaxDesired*）は、`ObjectToolset.SetProperties`だと許可リストで拒否されます。Min/MaxDesired*を送ると「`'minDesiredWidth' is disabled by its EditCondition (bOverride_MinDesiredWidth)`」が返り、オンにする`bOverride_*`の側も書けません。

Pythonの`set_editor_property("b_override_width_override", …)`も、プロパティが見つからず失敗しました。下のように、UEFN Pythonの`SizeBox.set_width_override()`と`set_height_override()`を使えば設定できます。

```python
# 断片: SizeBox の幅・高さを UEFN Python で設定する（`size_box` は取得済みの SizeBox。MCP の SetProperties では拒否される）
import unreal

def set_size_box(size_box, width, height):
    size_box.set_width_override(width)
    size_box.set_height_override(height)
```

ImageのColorAndOpacityは、LinearColorをそのまま書きます（`{"r":1,"g":1,"b":1,"a":0.75}`）。`SpecifiedColor`で包むと拒否されます。画面の隅に固定するHUDは、キャンバススロットの`LayoutData`に`Anchors`（Minimum / Maximum）、`Offsets`（アンカーからのpx）、`Alignment`をまとめて書けば組めます。

HorizontalBoxはListWidgetClassesに出ないので、`StackBox`（Orient_Horizontal）を使います。

共通ボタン派生のボタン同士なら、ReplaceWidgetWithTemplateで置き換えても、名前・スロット・view event（引数付きも）・バインド・フォーカス参照が残ります。ツールが親処理の警告でエラーを返しても、置換は完了しています。読み返して確認してください。Custom Buttonへ置き換える場合は、配線の作り直しが必要です。

順番は「置換してから、SizeBoxで包む」です。逆にすると一時オブジェクトに掛かって、ツリーが壊れました。もし壊してしまったら、`AssetTools.reload_asset`で未保存の変更を捨てましょう。

見た目の小ワザとしては、斜めの帯はImageのshear、斜体っぽい文字はskewAmountで作れます。

`MoveWidget`（並べ替え）はスロットが作り直されるので、位置や大きさが消えるおそれがあります。SizeBoxの幅指定やSpacerは、プロジェクトのクラス制限やMCPの許可リストで拒否されることがあり、透明なImageで幅を作った例があります。また、v43.12時点のUEFNのUMGには、Retainer Boxがありません（`ListWidgetClasses`で確認しました）。

### 3. バインド
変換付きバインドの`conversionName`には、K2Nodeならクラス名、関数なら関数名だけを渡します（例は`MVVMK2Node_MakeBrushFromSoftTexture`）。フルパスで書くと、変換なしで作られてしまいます。テクスチャからBrushへの変換は、このK2Nodeならピン入力が要りません。

`CreateViewBinding`のconversionNameは必須なので、省略できません。変換なしで直結するときは`""`を渡します。messageをTextBlock.Textにつなぐのは、これで作れました。

気を付けたいのが、作り直しのつもりで同じバインドをもう一度`CreateViewBinding`するケースです。コンパイルは通るのに、重複して2本になります。何度も流すスクリプトは、先に`ListWidgetViewBindings`で同じ宛先を探して、`RemoveWidgetViewBinding`で外してください。

変換付きバインドは、ListWidgetViewBindingsの`sourcePath`が空に見えることがあります。ソースは`savedPins`にあって壊れてはいないので、作り直さないでください。

変換関数のピン（反転の`FalseVisibility`など）は書けません。Verse側に、反転済みのboolフィールドを用意しておきます。

色の欄を`ColorAndOpacity`につなごうとしても、ゲッターがあるためパスを作れず失敗します。つないだ後に欄を消すと、つなぎが残ってコンパイルが通らなくなるので、RemoveWidgetViewBindingで外してください。

UIのentityに出るのは`message`の欄だけで、floatの欄は出ません。そのため、ちらつきは「文を空にする」形で作ります。スロットの位置もVerseの欄でバインドできないので、タッチ用の余白は、透明な詰め物を出し入れしてStackBoxの並びで押し出します。

### 4. ボタン → Verse event（view event）
引数なしのeventは、次の順で配線します。

1. `AddVerseField(type:"event")`を呼びます。
2. `MVVMToolset.CreateViewEventBinding(eventContext=<ボタン>, eventPropertyPath="OnButtonBaseClicked"（Custom Button は "OnButtonClicked"）, destinationContext=null, destinationPropertyPath=<event のフィールド名そのもの>)`を呼びます。
3. Compileします。

作ったら`destinationPath`を読んでください。`bindingKind = Function`、`SelfContext`、`memberName = <event名>`になっていれば、エディタで配線したものと同じ形です。v43.10以降は複数のWBPでこの形になり、Compileも保存時のValidationも通りました。

実行先がProperty（`VerseFieldInternalVariable_<名>`）になると、「イベントを生成できませんでした」となってボタンが反応しません。v43.00では、内部変数名を実行先に渡したときに失敗しました。これが引数の違いによるのか、UEFN側の修正によるのかは、切り分けられていません。

`destinationPath`は`set_properties`で直せない（「could not be set」になります）ので、`MVVMBlueprintView_0.events`から外して作り直します（下の5）。

なお、セッションでボタンを押してeventが届くところまでは、まだ確認していません。最初の1件は実機で押して確かめて、だめなら次の複製方式に切り替えましょう。

引数の値（savedPinsのdefaultString）は、MCPから書けません（「could not be set」）。引数付きで配線したいときは、人が配線したWBPを`AssetTools.duplicate`で複製します。view eventもピンの値も引き継がれて、RenameWidgetやEditVerseFieldにもGUIDで追従します。

この方式は、ボタン番号をeventのint引数1本にまとめる`ButtonEvent(N)`のような設計と相性が良いです。なお、event型のフィールドは改名できません。

既存の配線を見たいときは、`...MVVMBlueprintView_0`の`events`を`get_properties(["eventPath","destinationPath","savedPins"])`で読みます。`ListWidgetViewEvents`が返すのは張れる候補の一覧で、今の配線ではありません。

Conditionの実行先に`UserWidget.PlaySound`を使うと、コンパイルで「条件を生成できませんでした」になります。SEはAudio Playerで鳴らしましょう。また、Conditionを足した直後のintの変更は拾わないことがあるので、0.1秒待ってから値を上げてください。

### 5. 削除
ウィジェットを消してもview eventが残っていると、コンパイルに失敗します。`ObjectTools.set_properties`で、`MVVMBlueprintView_0.events`を残す分だけで書き戻してください。バインドは`RemoveWidgetViewBinding`、フィールドは`RemoveVerseField`で外します。

ここで忘れやすいのが、RemoveVerseFieldではView Bindingが消えないことです。残っていると、WBPのコンパイルが「プロパティ パス … Noneが無効」で失敗します。フィールドを外す前後に`MVVMToolset.ListWidgetViewBindings`で探して、外してください。

配線を壊したくない部品は、削除せずにCollapsedの退避用パネルへ移しておきましょう。

### 6. Validationでだけ落ちるプロパティ上書き
実際に落ちた上書きは、次のものです。

- ActionWidgetの`DesignTimeKey` / `InputActions`
- UniformGridPanelの`MinDesiredSlotWidth/Height`
- 共通ボタン派生のボタンの`OverrideDefaultHeight` / `ButtonHeight`

直すときは`ObjectTools.reset_properties`で既定値へ戻し、大きさはSizeBox・padding・Canvasスロットで出します。paddingは検証に掛かりません。作業が終わったかどうかは、セッション開始（保存時のValidation）まで通して判断してください。

ビルドエラーが「ウィジェットの新しいメンバーが見つからない」のときは、検証で落ちる前触れかもしれないので注意です。新しい版が読み込まれる前の、古い定義でビルドした可能性があります（後続のビルドは成功していました）。ビルド時刻とログを確かめましょう。

### 7. MCPで扱えないUMG要素
UMGアニメーションのトラックとキーは扱えません。Render Transformのキーは、読むこともできません。ただ、v43より後はSequencer Toolsetが追加されたので、変わった可能性があります（未検証です）。

WBPの画像は、`CaptureAssetImage`では取れません。`SemanticSearchToolset.RenderToolset.RenderAsset`にWBPを渡すと画像で返ります（v43.xで実測。[McpCapabilityMatrix](McpCapabilityMatrix.md)、[03_UI_Presentation/UMGAuthoringViaMCP](../03_UI_Presentation/UMGAuthoringViaMCP.md)）。デザイナー画面などWBP以外の見た目は、ウィンドウキャプチャで取ります（[VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)）。v44.00での動作は、まだ確認していません。

### 8. MCPで作ったWBPとVerseフィールド（v43.10〜v43.12で復旧できた手順）
MCPで作ったWBPは、エディタで開いてコンパイルし、再保存しないと`VerseClassFields`が`.uasset`に書かれません。そのときのビルドはエディタのメモリ上の情報で通るので、気づきにくいんです。この状態の`.uasset`には`VerseClassSettings`も`VerseClassFields`もありません。

UEFNを再起動すると、起動時のコンパイルが`3506 Unknown member <フィールド> in <WBP>`で失敗します。Verseクラスがplaceholderのままレベルを読み込み、別のentityの`Serial size mismatch`でUEFNが落ちました。しかも、コンパイルしただけでは「未保存」扱いにならず、保存の対象にもなりません。

こうなったら、次の順で復旧します。

1. Verseの参照側のファイルを、一時的にプロジェクトの外へ出します。
2. UEFNを起動して、WBPを開いてコンパイルします。
3. `EditorAssetLibrary.save_asset(path, only_if_is_dirty=False)`で保存します。
4. `.uasset`に`VerseClassFields`があることを確認します。
5. ファイルを戻してBuildAllします。

直前のBuildAllが`3594`（structのフィールドに`<internal>`）で失敗して`Rollback failed`が出ていた場合は、先にstructをclassにしてください。予防するなら、WBPをMCPで作ったその場で、Verseの参照を足す前に開いてコンパイル・保存しておきます。

下は、手順3の保存をエディタ内Pythonで書いたものです。

```python
# 断片: 復旧: 開いてコンパイルした WBP を、変更なしでも強制的に保存する（エディタ内 Python）
import unreal

path = "/Game/MyProject/UI/WBP_Example"  # 自分の WBP のパスに置き換える
unreal.EditorAssetLibrary.save_asset(path, only_if_is_dirty=False)
```

`EditorAssetLibrary`は旧ライブラリで、[UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)では非推奨とされています。ここでは、UEFNで確かめた形のまま使っています。

WBPのクラス既定値（`bIsFocusable`や`desiredFocusWidget`など）を変えるときは、`ObjectToolset.SetProperties(<WBP>.Default__<WBP>_C)`で設定して、Compileと保存をします。

`color`型や`material`型などのVerseフィールドを新しく足したら、ウィジェットを構築する箇所で初期値を入れてください。入れないと、構築する側で3600になります。ちなみに、アイコンをmaterialのテクスチャパラメータにすると、円形クリップもmaterial側でできます。

## v44.10での違い
v44.10では、WBPを作る・直すツールが`WidgetBlueprintEditorSubsystem`・`VerseFieldsToolset`・`MVVMToolset`・`WidgetStaticAnalysisToolset`（読み取り専用）に分かれました。上の手順の`UMGToolSet`のツール名は、`list_toolsets`で毎回確かめて読み替えてください。

folderPathのようなフォルダを渡す引数には、プロジェクト名ではなくGUID名のコンテンツルートを使います。プロジェクト名を渡すと、エラーにならずに空の配列が返ります。

WBPからは、`<名前>`と`<名前>_entity`の2つのVerseクラスが生成されます。v43では「event型の欄を持つWBPには`_entity`が生成されない」という記録がありましたが、一律ではありません。eventを持っていて`_entity`もあるWBPがあるので、使う前にAssets digestで確かめましょう。

また、v44.10時点の公開digestには、Scene GraphのUI componentがありません。画面はWBPと`player_ui.AddWidget`（ZOrder・InputMode）で出します。

## やりがちな失敗
- BuildAllを挟まず、digestを確認しないでVerse側から新しいフィールドを参照する。
- 変換付きバインドの`sourcePath`が空なので壊れていると考えて、作り直す。
- SizeBoxで包んでから、ReplaceWidgetWithTemplateする。
- CompileとBuildAllが通っただけで、UI作業を完了にする。
- `RemoveVerseField`だけでフィールドを外して、View Bindingを残す。

## 確認したこと
- 片側だけ確認（v43.00）: message型の既定値が入らないこと、`UEFN_TextBlock`のクラスパス、paddingの書き先、SizeBoxの幅と高さの設定、TextBlockの拒否、色とキャンバススロットの書き方。
- 片側だけ確認（v43.00）: message → TextBlock.Textの直結、View Bindingが残るとコンパイルに失敗すること。
- 片側だけ確認（v44.10）: 「v44.10での違い」の内容（ツール一覧とdigestを見ただけです）。
- 未検証: 新しく作ったWBPに追加の手順が必要という点は、版と確かめた方法の記録がありません（03のUMGAuthoringViaMCPと同じ扱いです）。
- 未検証: セッションでボタンを押してeventが届くかどうか、UMGアニメーションのトラックとキーの扱いが変わったかどうか、v44.00でのWBPの画像取得。

## 関連
- [03_UI_Presentation/UMGVerseFieldBinding](../03_UI_Presentation/UMGVerseFieldBinding.md)、[03_UI_Presentation/WorldSpaceWidgets](../03_UI_Presentation/WorldSpaceWidgets.md)、[VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)
