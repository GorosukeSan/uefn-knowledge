# ActionWidget でキーのアイコンを出す

> 要約: 「Eで開く」のようなキー表示がパッドやリマップに合わない、アイコンが急に消える、という場合のActionWidgetの使い方です。
> 対象: UEFN v43.00

## 固定の文字だと何が困るのか

"E"や"R"のような固定の文字や、HUDメッセージデバイスの文字は、キーボードの違い・パッド・リマップに合わせて変わりません。パッドの人にも「E」と出てしまうわけです。

そこで、UMGのActionWidgetに入力アクションを渡して、アイコンを出してもらいます。

## やり方

### 1. キー表示はActionWidgetに実際の入力アクションを渡す

機種に合った、リマップ後の正しいアイコンを出せるのは、UMGのActionWidgetだけです。MCPで書けるのは`displayType`と`enhancedInputAction`だけで、inputActionsとdesignTimeKeyは、プレビューのためでも変えないでください。変えると検証エラーになります。ActionWidgetには、キーの周りの枠だけを消す設定もありません。

### 2. アイコンが出る条件

アイコンが出るのは、**その入力アクションを含むMappingが、そのプレイヤーで有効な間だけ**です。割り当てが無くても出す設定は、v43.00時点ではありません。

そのため、入力モードAll（メニューを出している間）では、キャラクター操作のMappingが無効扱いになって、ゲーム操作のアイコンは自動で隠れます。急に消えても不具合ではありません。

UI用のアクション（`IA_UI_*`）のMappingは、最初は無効なので、メニューの中のアイコンも出ません。MenuNavigationMappingを足してあげましょう（[メニュー表示中の入力](MenuInputMapping.md)）。また、タッチ端末ではアイコンは出ません。タッチ端末の場合は、ActionWidgetと枠の画像をVisibilityで隠して、案内の文言もタッチ用に別で用意します（[タッチ端末向けのUI・入力](TouchInputUI.md)）。

### 3. Verseから分からないこと

今のキー割り当ては、Verseから読めません。テキストで補足したい場合は、デフォルトのキーを手で書きます。

`HotbarMapping`のアクションは、v44.00時点では、Verseのコードから名前で指定できません。入っているのは`IA_CustomHotbarSlot1`〜`8`（Shift+1〜8 / RB+十字・右ボタン）です。`@editable`の`[]input_action(logic)`に8個のアセットを入れる形なら、ビルドが通り、値も保存されます。

### 4. WBPから生成される2つのVerseクラス

WBPからは、`<名前>`と`<名前>_entity`の2つのVerseクラスが生成されます。3D UMGで使うのは_entityの方です。event型のVerseフィールドを持つWBPを3D UMGで使う場合は、先にAssets digestで_entityがあるかを見てください（[MCPでWidget Blueprint（UMG）を組む手順と落とし穴](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)の「v44.10での違い」）。ワールドに出す吹き出しは表示専用にして、ボタンのイベントを持たせない形にします。

## やってしまいがちなこと

「Eで開く」を文字で書くと、パッドやリマップを使う人に違う情報が出ます。また、メニュー中にアイコンが消えても不具合ではないので、designTimeKeyはいじらないでください。

## 関連
- [メニュー表示中の入力](MenuInputMapping.md)
- [タッチ端末向けのUI・入力](TouchInputUI.md)
- [ワールド空間のウィジェット](WorldSpaceWidgets.md)
