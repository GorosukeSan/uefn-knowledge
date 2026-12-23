# UMG の Verse フィールドと View Binding（WBP と Verse のデータ連携）

> 要約: WBPとVerseをつなぐときに、エラー3600が出る、隠したらレイアウトが崩れた、フィールドが消えて3506になる、といった困りごとの対処をまとめます。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（項目ごとの内訳は「確認したこと」）

## 最初に知っておきたいこと

WBPにVerseフィールドを持たせて、View Bindingで見た目に反映する、というのが基本の形です。ここで引っかかりやすいのが次の3つです。

- Verseフィールドに既定値が無いと、Verseで`W_X{}`を生成した瞬間にエラー3600になります
- texture型のフィールドは「未設定」に戻せません
- bool → Visibilityの自動変換は、falseがCollapsed（大きさ0）、trueがVisibleです。レイアウト崩れやクリックの奪取はここから起こります

### 1. WBPはVerseのクラスとしてそのまま使う

```verse
# 断片: W_ExampleMenu は WBP 由来の型なので型チェックできない。edit_choice は自作の enum（TakePhoto / Close）。
# <suspends> の関数の中で AddWidget した直後に書く（呼び出し元は spawn か suspends の文脈）
Root := W_ExampleMenu{Title := TitleText, ShowHint := true}
set Root.Thumbnail = NewTexture            # フィールドを直接書く
Choice := race:
    block:
        Root.TakePhotoClicked.Await()
        edit_choice.TakePhoto
    block:
        Root.CloseClicked.Await()
        edit_choice.Close
```

Verseに公開されたWBPは、Verseのクラスとして生成されます。そのため、初期化もフィールドの書き換えもイベント待ちも、そのまま書けます。`W_ExampleMenu`はWBPから作られる型なので、このコードは型チェックできていません。選択肢が複数あるイベントは、このように`race`でenumやintに変換します。

#### 使用例: ボタンのeventを関数で受ける

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

edit_choice := enum:
    TakePhoto
    Close

# WBP のボタンの event を引数で受ける。呼ぶ側は AwaitChoice(Root.TakePhotoClicked, Root.CloseClicked)
AwaitChoice(TakePhotoClicked:event(tuple()), CloseClicked:event(tuple()))<suspends>:edit_choice =
    race:
        block:
            TakePhotoClicked.Await()
            edit_choice.TakePhoto
        block:
            CloseClicked.Await()
            edit_choice.Close

# 番号付きのボタンは、本物のクリックと、外から渡す番号の早い方を取る
AwaitSlot(Clicked:event(tuple(int)), Injected:event(int))<suspends>:int =
    race:
        block:
            Pressed := Clicked.Await()
            Pressed(0)
        Injected.Await()
```

WBPの型に依存しないように、eventだけを引数で受ける形にしました。`AwaitChoice`は押されたボタンをenumにして返し、`AwaitSlot`は9で触れる番号付きボタン向けです。どちらもsuspendsの文脈から呼びます。

### 2. フィールドの既定値は必ず入れる

stringやmessageなどは、`W_ExampleMenu{SelectedId := ""}`のように生成時に値を入れるか、WBP側で既定値を設定します。忘れるとエラー3600です。

texture型は既定値が必須です。MCPの`EditVerseField(newDefaultValue)`などでエディタ側に入れておけば、Verse側の初期化は要りません。

### 3. 表示・非表示はlogicフィールド → Visibilityバインドで行う

```verse
# 断片: Verse 側は logic フィールドを書き換えるだけ。Visibility へのバインドは WBP 側
set Root.ShowHint = false
```

文言を空文字にして消すのはやめましょう。文言は固定の値を一度入れておいて、`ShowX:logic`を`Conv_BoolToSlateVisibility`でVisibilityにバインドします。Verse側はlogicフィールドを書き換えるだけです。

アイコンの無いスロットはtextureを空にできないので、前の値を残したまま`Slot<N>HasIcon = false`で隠します。ボタンを隠すときは、背景と文字のVisibilityにも同じフィールドをバインドしてください。ボタンだけだと、背景が残ってしまいます。

### 4. bool→Visibilityの副作用を避ける

副作用の1つ目は、グリッドの崩れです。UniformGridPanelはCollapsedの子を除いて行列を数え直すので、空き枠をCollapsedにするとレイアウトが引き伸ばされます。対策は次のどちらかです。

- カードを常時表示のOverlayスロットで包み、空き枠の画像を下に敷きます
- 空き枠も表示したまま、floatフィールドで`RenderOpacity = 0.25`にして、押しても何もしないようにします（パッドのフォーカスが届く状態も保てます）

falseをHiddenにする変換ピンは、MCPでは書けません。

2つ目は、クリックの奪取です。trueになると`Visible`になり、親で設定した`HitTestInvisible`を上書きしてボタンのクリックを奪います。ボタンより手前の装飾画像は、VisibilityをHitTestInvisibleに固定して、RenderOpacity（0 / 1）で出し分けましょう。

数字テクスチャは、0〜9のImageを並べてboolで出し分けます。画像を選ぶのはWBP側で、Verseはboolを渡すだけです。

### 5. 一覧・数値表示の小技

人数が変わる一覧は、TextBlock 1つに、Verse側で改行を入れてJoinしたmessageを渡します。プレイヤー名はstringにせず、agentをlocalized messageに埋め込んでください。

残り回数などは`Ceil`で切り上げると、「あと1回」が0と表示されずに済みます。

### 6. UIはスロット番号だけを出力し、番号→実体の対応はゲーム側が持つ

一覧系のWBPは、int引数のeventでスロット番号だけを送ります。WBPへの入力は、`Slot<N>Name`などの、スロットごとの名前・価格・アイコン・アイコン有無のVerseフィールドです。

番号と商品の対応は、Scene Graph側の配列（entity参照）が持ちます。UI用の数値IDと永続IDを二重に管理しないようにしましょう。`ButtonPressed(N)`のようなevent 1本にまとめておけば、配線も1本で済みます。

### 7. 入れ子のWBPへのバインド

親WBPのフィールド → 子WBPのVerseフィールド → 子のTextBlockという2段のバインドで更新が伝わるかは、まだ確認していません。効かない場合は、親のフィールドを子の中の部品へ直接バインドします。ただし、子のConditionを使った演出の合図には、別の手段が必要です。

また、event型のフィールドを持つWBPは、3D UMG用の`_entity`クラスが生成されなくなるという記録がありますが、確かめていません。`_entity`が生成された例もあるので、digestで確かめてください（[McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)の「v44.10での違い」）。

### 7b. Verseフィールドが生成クラスに出ないときは、WBPを開いてからCompile → 保存 → BuildAll

フィールドが生成クラスに出ないときは、この手順です（症状は節8）。MCPなら次の順に呼びます。

1. `EditorAppToolset.OpenEditorForAsset`
2. `UMGToolSet.CompileWidgetBlueprint`
3. 保存
4. `VerseToolset.BuildAll`

開かずにAddVerseField / Compile / 保存 / Buildをしただけでは出ませんでしたが、この手順では出ました。プロジェクトを開き直した後も、もう一度開いてからビルドすると出ています。節8の操作では戻らず、この手順で出る理由は分かっていません。

### 8. v43.00: Verseフィールドが生成クラスから消えることがある

プロジェクトを開き直した後、WBPのVerseフィールドが、生成されたVerseクラス（`<WBP名>`と`<WBP名>_entity`の両方）から消えることがありました。フィールドを書くコードは3506（`Unknown member ... in <WBP名>_entity`）になりますが、`ListVerseFields`ではフィールドが残って見えます。

WBPのコンパイル、保存、`EditVerseField`、新しいフィールドの`AddVerseField`、ビルドが通る状態での開き直しでは、戻りませんでした。複製したWBPにも`_entity`型は作られるものの、フィールドは出ません。ログには`ClassSuper path '/verse.org/SceneGraph/UI/umg_widget' that is not registered. Nulling out.`が毎回出ていましたが、開き直す前にも出ていたので、原因かどうかは分かりません。

戻す手順は節7bです。回避したい場合、実行時に値を変えない文言は、Verseフィールドを使わずWBPに直接書きます（3D UMGの看板は[WorldSpaceWidgets](WorldSpaceWidgets.md)の5）。Verseフィールドを使うWBPは、開き直した後、最初にBuildAllが通るか確かめてください。

Verseフィールドを外すときは、`RemoveVerseField`だけだとView Bindingが残ります。WBPのコンパイルは「プロパティ パス … Noneが無効」で失敗します。そこで、MVVMToolsetの`ListWidgetViewBindings`で探して、`RemoveWidgetViewBinding`で外します（[05_Tooling_AIWorkflow/McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)）。

### 9. ボタンを外から押す（MCP・テスト）ときのeventの型

UMGのボタンのeventは、`event(tuple())`と`event(tuple(int))`の2種類です。`event(tuple())`の方は、Verseから`Signal`できます。本物のクリックと同じ経路を通りますが、実行時の動きは見ていません。

一方、v43.00時点では、1要素のタプル`tuple(int)`の値をVerseで作れません（5通り試して全部だめでした）。そのため、`event(tuple(int))`はVerseからSignalできません。番号付きのボタンを外から押したい場合は、「本物のクリック」と「外から渡された番号」の早い方を`race`で待つ形にします。通常のクリックの挙動は変わりません。

### 10. セッションのクックだけ3506になる・新しいWBPのフィールドがdigestに出ない

エディタのBuildAllは通るのに、セッション開始時のサーバー側のビルドで`Script error 3506: Unknown member '<フィールド>' in '<WBP>'`が出て、cook_failureになりました。MCP（VerseFieldsToolset）で足したフィールドが、ディスクの.uassetに入っていなかったようです。原因は確かめていません。WBPを保存し直して、.uassetのバイナリにフィールド名があるのを確かめてから始めると通りました。

新しく作ったWBPで、digestのクラスが空になって、VerseからUnknown memberになったこともあります。コンパイル・保存・`EditVerseField`で1項目を編集しても、アセットの`VerseClassFields`タグが書かれませんでした。このときは、フィールドが正しく出ている既存のWBPに中身をまとめて回避しました（節8と同じ系統かは分かりません）。

ほかにも、次の点に気を付けてください。

- WBPを作り直した後はdigestが古いままなので、エラーの行を一時的に外してビルドし、digestを作り直してから名前を確かめます
- WBPを読み込み直すと、ボタンのクリックの配線が外れることがありました。Verseフィールドのパネルでフィールドを一度編集 → コンパイル → 保存で戻りました
- texture型のフィールドは既定値が必須なので、小さな透明PNGを`TextureToolset.ImportFile`で取り込んで入れます

### 11. MCPで作ったWBPは、エディタで開いてコンパイル・再保存しないと再起動後にVerseが壊れうる

節10の「新しいWBPのdigestが空になる」の続きです。ビルドは、そのときエディタのメモリ上にあったクラス情報で通っていましたが、.uassetには`VerseClassSettings` / `VerseClassFields`がありませんでした。

UEFNを再起動すると、起動時のコンパイルが`3506 Unknown member <フィールド> in <WBP>`で失敗しました。Verseクラスがplaceholderのままレベルを読み込んで、別のentityの`Serial size mismatch`でUEFNが落ちました。コンパイルは「未保存」扱いにならないので、保存対象にも入りません。

復旧の手順は次のとおりです。

1. Verseの参照側ファイルを一時的にプロジェクト外へ移します
2. UEFNを起動し、WBPを開いてコンパイルします
3. `EditorAssetLibrary.save_asset(path, only_if_is_dirty=False)`で保存します
4. .uassetに`VerseClassFields`があることを確認します
5. ファイルを戻してBuildAllします

直前のBuildAllが`3594`（structのフィールドに`<internal>`）で失敗して`Rollback failed`が出ていた場合は、先にstructをclassにしてください。

予防として、MCPでWBPを作ったりフィールドを足したりしたら、その場でWBPを開いてコンパイル → `save_asset`（`only_if_is_dirty=False`）し、.uassetの文字列で確認してから終えましょう。

### 12. Verseフィールドの型ごとの使い道

この表はv40.00前後の公開情報がもとで、まだ確かめていません。

| 型 | バインドのしかた |
|---|---|
| logic | ボタンの有効 / 無効や、「To Visibility (Boolean)」での表示切替に使います（副作用は節4）。Conditionではtrue = 1、false = 0として比べます |
| int | 「To Text (Integer)」で文字にします。値が変わった瞬間にConditionが調べられるので、値ごとにアニメを再生できます（[UMGAnimationTrigger](UMGAnimationTrigger.md)） |
| float | 「Set Scalar Parameter」でUIマテリアルのスカラーを動かします（ゲージなど） |
| message | 文字です。stringは使えないので`<localizes>`で作ります（[UITextLocalization](UITextLocalization.md)） |
| event | ボタンのクリックなどです。listenableではないので`Subscribe`せず`Await`で待ちます |
| color / color_alpha | 色 |
| texture | Imageのブラシに「Set Soft Texture Parameter」をつなぎ、マテリアルのテクスチャパラメータ名を入れます。通常のTexture Parameterの方では効きませんでした |
| material | 「ソフトマテリアルからブラシを作成」でImageに入れます。パラメータはVerse側で書いてから渡します（[MaterialParametersFromVerse](MaterialParametersFromVerse.md)の2） |

マテリアルのパラメータを変えるバインドは、コンパイルで警告が出ることがあります（公開情報の時点では、無視して動きました）。

丸いアイコンを作るには、textureフィールドと、形で抜くマテリアルを使います。自作する方法は[UMGButtonAndImageTechniques](UMGButtonAndImageTechniques.md)の6にあります。ほかに、Fortnite → UI → Materialsの`M_UI_Texture_Mask`からマテリアルインスタンスを作って、Shapeを変える方法もあります。

### 13. フィールドが増えたらカテゴリで分ける

これは2026年の公開情報です。Verseフィールドの編集欄のAttributesに`@editable`を足して、`Category`に名前を入れると、一覧がカテゴリごとに分かれます。状態の値とeventを分けておく、といった使い方ができます。

## やってしまいがちなこと

- stringフィールドを既定値なしで追加すると、生成時に3600になります
- 文言を""にして非表示の代わりにしないでください
- グリッドの空き枠は、Collapsedにしないでください
- 装飾画像の表示切替をbool→Visibilityで行うと、下のボタンが押せなくなります
- `RemoveVerseField`だけでフィールドを外すとView Bindingが残り、コンパイルが失敗します

## 確認したこと
- 片側だけ確認（v43.00、実機のみ）: 節7bの手順。
- 片側だけ確認（v43.00、エディタのみ）: 節8のフィールドが消える現象。
- ビルドで確認（v43.00）: `event(tuple())`はVerseからSignalできること（型の話まで）。
- 片側だけ確認（v43.10、エディタのみ）: 節10の内容。
- 片側だけ確認（v43.12実機）: 節11の内容（クラッシュの再現と復旧まで実施）。
- 未検証: 節7の2段バインドと`_entity`の生成、節9の実行時の動き、節10の原因、節12と節13の公開情報。

## 関連
- [UMGAuthoringViaMCP](UMGAuthoringViaMCP.md)
- [UMGHitTestAndLayout](UMGHitTestAndLayout.md)
- [UMGAnimationTrigger](UMGAnimationTrigger.md)
- [WorldSpaceWidgets](WorldSpaceWidgets.md)
- [05_Tooling_AIWorkflow/McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)
