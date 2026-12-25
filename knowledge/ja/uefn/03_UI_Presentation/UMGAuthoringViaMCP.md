# MCP で Widget Blueprint を組む

> 要約: MCPでWidget Blueprintを作っていて、ウィジェットが置けない、値を渡しても何も変わらない、Verseから見えない、というときの要点です。
> 対象: UEFN v43.12

## このページの使い方

UMGToolSet、ObjectTools、VerseFieldsToolset、MVVMToolsetなどを使って、WBPを作ったり配線したりするときの話です。ここには、UIを実装している最中に最低限守ることだけを書いています。詳しい手順や失敗したときの対処は、[05_Tooling_AIWorkflow/McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)にまとめています。

### 1. BP派生ウィジェットは「Imageで置いて差し替え」

v43.12時点では、MCPの`AddWidget`はBP派生ウィジェット（UEFN_TextBlockを含みます）を作れません。そこで、次の手順で置きます。

1. `/Script/UMG.Image`などで仮に置きます
2. `ReplaceWidgetWithTemplate`で、目的のBP（UEFN_TextBlock、Loud派生ボタンなど）に置き換えます
3. `RenameWidget(newDisplayName)`で名前を付けます

SizeBoxなどで包むのは、置き換えた後にしてください。包んだ後に置き換えると、一時オブジェクトの方が置き換えの対象になり、ツリーが壊れます。

ツールが親処理の警告でエラーを返しても、置き換えは完了していることがあるので、読み返して確認します。壊してしまった場合は、`AssetTools.reload_asset`で未保存の変更を捨てれば戻せます。

Widget名とVerseフィールド名は同じ名前空間なので、同じ名前にしないでください。

`UEFN_TextBlock`のクラスパスは`/Game/Valkyrie/UMG/UEFN_TextBlock.UEFN_TextBlock_C`です。ListWidgetClassesにもFindAssetsにも出ないので、直接指定します。詳しくは[MCPでWidget Blueprint（UMG）を組む手順と落とし穴](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)の2にあります。

### 2. プロパティ設定

`ObjectTools.set_properties`の`values`は、JSONの文字列で渡します。

```json
{"values": "{\"bScrollEnabled\": true}"}
```

こちらが正しい形です。次のようにオブジェクトをそのまま渡すと、エラーにならずにfalseが返り、何も変わりません。

```json
{"values": {"bScrollEnabled": true}}
```

falseを見落とすと、設定できたつもりで先へ進んでしまうので気を付けましょう。プロパティ名は、`list_properties`が返すcamelCaseです。

`UEFN_TextBlock_C`のスクロールは、詳細パネルの表示では`scroll_enabled`ですが、`ObjectToolset.SetProperties`では`bScrollEnabled`です（`ScrollEnabled`はno such propertyになります）。Pythonの`WidgetBlueprint.widget_tree`は取れないので、`<WBP>:WidgetTree.<ウィジェット名>`のrefPathにObjectToolsetで書きます。文字を枠で切り取ってスクロールさせる場合は、文字と親の箱をFill（横いっぱい）にします。

Pythonで`widget_style.get_editor_property('normal')`のように取ったブラシは、参照で共有されています。同じstyleに別の値を書くと一緒に変わるので、元の値を残しておきたい場合は、styleを取り直してください。

見た目を変えたら、その見た目のために入れていた補正も外しましょう。ボタンの影を消しても、影の分だけ文字を下げていた余白（上6〜12）と文字の影（2px）が残っていると、文字が約8.5px下にずれます。

### 3. Verseフィールドは「Compile → 保存 → BuildAll」を挟んでからVerseを書く

Verseフィールドを足した直後はdigestが古いままなので、Verse側からは見えません。BuildAllを挟まずにVerseを書き始めると、ビルドエラーになります。

BuildAllを挟まずに古いdigestを見ると、`AddVerseField`の成功が返っても反映されていない（3506で落ちる）ように見えます。Compile → 保存 → BuildAllの後、digestにフィールドが出たことを確認してから、Verse側を書いてください。

それでも生成クラスやdigestに出ないときは、[UMGのVerseフィールドとView Binding](UMGVerseFieldBinding.md)の7b（WBPをアセットエディタで開いてからCompile → 保存 → BuildAll）の手順です。新規に作ったWBPには、`OpenEditorForAsset`を含む追加の手順が要ります（[MCPでWidget Blueprint（UMG）を組む手順と落とし穴](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)の1）。

フィールドのデフォルト値は型で扱いが違います。texture型は`EditVerseField(newDefaultValue)`で入れます。message型は、MCPから入れても空のままです（v43.00）。配置ごとに固定の文言を出すなら、WBPを複製してTextBlockに直接書きます（[ワールド空間のウィジェット](WorldSpaceWidgets.md)の5）。また、v43.00では開き直した後にVerseフィールドが生成クラスから消えて、3506になったことがあります（[UMGのVerseフィールドとView Binding](UMGVerseFieldBinding.md)の8）。

Verseフィールドを外すときは、`RemoveVerseField`の前後に`ListWidgetViewBindings` / `RemoveWidgetViewBinding`でView Bindingも外してください。残っていると「プロパティ パス … Noneが無効」（日本語表示のエディタでの文言）でコンパイルに失敗します。

### 4. View Binding / View Event

変換付きのバインディングは`sourcePath`が空に見えますが、壊れていません。`savedPins`の方を読みます。

変換の指定は`CreateViewBinding`の`conversionName`に入れます。K2Nodeならクラス名、関数なら関数名です。テクスチャ → Brushは`MVVMK2Node_MakeBrushFromSoftTexture`です。

ボタンから引数なしのVerseイベントへつなぐ手順は、次のとおりです。

1. `AddVerseField(type=event)`でイベントを足します
2. `CreateViewEventBinding(eventPropertyPath="OnButtonBaseClicked", destinationContext=null, destinationPropertyPath="<eventのフィールド名そのもの>")`を呼びます。Custom Buttonのときは`"OnButtonClicked"`にします（[MCPでWidget Blueprint（UMG）を組む手順と落とし穴](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)の4）
3. Compileします

これで、エディタで配線したときと同じFunction形（SelfContext）になります。実行先に内部変数名の`VerseFieldInternalVariable_<名>`を渡すとProperty扱いになり、ボタンが反応しません。

引数付きeventの引数の値は、MCPから書けません。毎回手で作らず、配線済みのWidgetを`AssetTools.duplicate`すると、view eventとピンのデフォルト値ごと引き継がれます。`RenameWidget`にも追従します。

すでにある配線は、BlueprintViewの`events`要素を`get_properties(["eventPath","destinationPath","savedPins"])`で読めます。`ListWidgetViewEvents`の方は、つなげる候補の一覧です。作り直しや削除の手順は、[MCPでWidget Blueprint（UMG）を組む手順と落とし穴](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)の4・5にあります。

### 5. MCPでできないこと（v43.00前後の記録）

- bool → Visibilityの、false = Hiddenにする変換ピン（v42の記録）
- Widgetアニメーションのトラック編集（WidgetAnimationToolsetにSequencer系がありません。v42の記録）
- Widget Blueprintの`CaptureAssetImage`（v43.10では`RenderToolset.RenderAsset`でWBPを画像にできます。[05_Tooling_AIWorkflow/McpCapabilityMatrix](../05_Tooling_AIWorkflow/McpCapabilityMatrix.md)のUMG）

v43.00でSequencerツールセットや画像を返すツールなどが追加されています。古いバージョンの記録の項目は、使っているバージョンで試してみてください。

v44.00のMCPにはSequencerScriptingの各ツールセット（`MovieSceneSequenceExtensions`・`MovieSceneTrackExtensions`・`MovieScenePropertyTrackExtensions`など）があります。v44.10では、ウィジェットアニメーション一式が`WidgetBlueprintEditorSubsystem`へ移動しました。

### 6. UMGをMCPで組むときのそのほかの注意点

`AddWidget`は`UEFN_TextBlock`を直接受け付けません。Imageを足してから、`ReplaceWidgetWithTemplate(/Game/Valkyrie/UMG/UEFN_TextBlock.UEFN_TextBlock_C)` → `RenameWidget`の順に置き換えます。

色のVerseフィールドを`ColorAndOpacity`につなごうとすると、ゲッターがあるためパスを作れず失敗します。つないだ後にフィールドを消すと、バインディングが残ってコンパイルが通らないので、`RemoveWidgetViewBinding`で外してください。

UIのentityに出るのはmessageのフィールドだけで、floatのフィールドは出ません。点滅させたいときは、文を空にしたり戻したりします。スロットの位置はVerseフィールドでバインドできないので、タッチ用の余白は、余白用の透明なウィジェットを出し入れしてStackBoxの並びで押し出します。

MCPで作ったWBPは、エディタで開いてコンパイル・再保存しないと、`VerseClassFields`が.uassetに書かれません（[UMGのVerseフィールドとView Binding](UMGVerseFieldBinding.md)の11）。押せない、ずれる、綴りが食い違うといった話は、[UMGで押せない・ずれる・にじむ原因](UMGHitTestAndLayout.md)にあります。

## 関連
- [05_Tooling_AIWorkflow/McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)
- [UMGのVerseフィールドとView Binding](UMGVerseFieldBinding.md)
- [UMGで押せない・ずれる・にじむ原因](UMGHitTestAndLayout.md)
