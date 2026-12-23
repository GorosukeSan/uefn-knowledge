# ActionWidget でキーのアイコンを出す

> 要約: 「Eで開く」のようなキー表示がパッドやリマップに合わない、アイコンが急に消える、という場合のActionWidgetの使い方です。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（実機での記録。各項目に版を併記）

## 固定の文字だと何が困るのか

"E"や"R"のような固定の文字や、HUDメッセージデバイスの文字は、キーボードの違い・パッド・リマップについてきません。パッドの人にも「E」と出てしまうわけです。

そこで、UMGのActionWidgetに入力アクションを渡して、アイコンを出してもらいます。

## やり方

### 1. キー表示はActionWidgetに実際の入力アクションを渡す

機種に合った、リマップ後の正しいアイコンを出せるのは、UMGのActionWidgetだけです。inputActionsとdesignTimeKeyは、プレビューのためでも変えないでください。変えると検証エラーになります。

### 2. アイコンが出る条件

アイコンが出るのは、**その入力アクションを含むMappingが、そのプレイヤーで有効な間だけ**です。割り当てが無くても出す設定は、v43.00時点ではありません。

そのため、入力モードAll（メニューを出している間）では、キャラクター操作のMappingが無効扱いになって、ゲーム操作のアイコンは自動で隠れます。急に消えても不具合ではありません。

UI用のアクション（`IA_UI_*`）のMappingは、最初は無効なので、メニューの中のアイコンも出ません。MenuNavigationMappingを足してあげましょう（[MenuInputMapping](MenuInputMapping.md)）。また、タッチ端末ではアイコンは出ません。

### 3. Verseから分からないこと

今のキー割り当ては、Verseから読めません。テキストで補足したい場合は、既定のキーを手で書きます。

v43.00時点では、HotbarMappingにVerseから検知できるアクションがありません。CustomHotbarSlot1は、HotbarMappingの中でShift+1 / RB+十字上です。

### 4. 副作用

WBPにevent型のVerseフィールドを持たせると、3D UMG用の_entityクラスが生成されなくなります。これは版も確かめ方も記録が無く、未検証です。ワールドに出す吹き出しには、ボタンのイベントを持たせないでください。

ただ、_entityが生成された例もあるので、digestで確かめてください（[McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)の「v44.10での違い」）。[WorldSpaceWidgets](WorldSpaceWidgets.md)の6にも同じ話があります。

### 5. キーの周りに四角い枠が出る: `displayType`をIconにする

キーの周りに四角い枠が出る場合は、displayTypeをIconにします。原因は、displayTypeがText（enumの0＝既定値）のままだったことのようです。ほかの画面は全部Iconでした。

ActionWidgetには枠だけを消す設定がなく、MCPで書けるのはdisplayTypeとenhancedInputActionだけです。designTimeKeyとinputActionsは、変えると検証で落ちます。icon_rim_brushなどはNoDrawTypeで、リソースもありません。

タッチ端末の場合は、ActionWidgetと枠の画像をVisibilityで隠して、案内の文言もタッチ用に別で用意します（[TouchInputUI](TouchInputUI.md)）。

## やってしまいがちなこと

「Eで開く」を文字で書くと、パッドやリマップを使う人に違う情報が出ます。また、メニュー中にアイコンが消えても不具合ではないので、designTimeKeyはいじらないでください。

## 確認したこと
- 片側だけ確認（v43.00）: このページの内容は、実機で記録したものです。
- 未検証: 4の_entityが生成されなくなること（版と確かめた方法の記録がありません）。
- 未検証: 5の四角い枠の原因（画素解析からの判断で、実機では確認していません）。

## 関連
- [MenuInputMapping](MenuInputMapping.md)
- [TouchInputUI](TouchInputUI.md)
- [WorldSpaceWidgets](WorldSpaceWidgets.md)
