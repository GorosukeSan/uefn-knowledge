# ActionWidget でキーのアイコンを出す

> 要約: 「E で開く」などのキー/ボタンのアイコンを UI に出すときは、固定文字ではなく UMG の ActionWidget に入力アクションを渡す。機種やキーのリマップに追従する。アイコンは「その入力アクションを含む Mapping が有効な間」だけ出るので、メニュー表示中に消えるのは不具合ではない。四角い枠が出るときは `displayType` を Icon にする。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（実機での記録。各項目に版を併記）

## 問題 / 背景
- "E" "R" などの固定文字や HUD メッセージデバイスの文字は、キーボード・パッド・リマップに追従しない。
- ActionWidget のアイコンが急に全部消えることがある。

## 解決策

### 1. キー表示は ActionWidget に実際の入力アクションを渡す
- 機種別・リマップ後の正しいアイコンを出せるのは UMG の ActionWidget だけ。
- `inputActions` / `designTimeKey` は、プレビューのためでも変更しない（変えると検証エラー）。

### 2. アイコンが出る条件
- **その入力アクションを含む Mapping がそのプレイヤーで有効な間だけ**表示される。割り当てが無くても出す設定は、v43.00 時点では無い。
- 入力モード All（メニュー表示中）では、キャラクター操作の Mapping が無効扱いになり、ゲーム操作のアイコンは自動で隠れる。UI 用アクション（`IA_UI_*`）の Mapping は既定で無効なので、メニュー内のアイコンも出ない。`MenuNavigationMapping` を足す（[MenuInputMapping](MenuInputMapping.md)）。
- タッチ端末ではアイコンは出ない。

### 3. Verse から分からないこと
- 現在のキー割り当ては Verse から読めない。テキストで補足する場合は既定キーを手書きする。
- v43.00 時点では、`HotbarMapping` には Verse から検知できるアクションが無い（`CustomHotbarSlot1` は HotbarMapping 内で Shift+1 / RB+十字上）。

### 4. 副作用
- WBP に event 型の Verse フィールドを持たせると、3D UMG 用の `_entity` クラスが生成されなくなる（未検証: 版と確かめた方法の記録が無い。[WorldSpaceWidgets](WorldSpaceWidgets.md) の 6 と同じ）。ワールドに出す吹き出しにボタンイベントを持たせない。

### 5. キーの周りに四角い枠が出る: `displayType` を Icon にする（未検証: 画素解析からの判断。実機での確認は未）
- 原因は `displayType` が Text（enum の 0 = 既定値）だったと見られる。他の画面はすべて Icon だった。ActionWidget には枠だけを消す設定は無く、MCP で書けるのは `displayType` と `enhancedInputAction` のみ（`designTimeKey` と `inputActions` は変えると検証で落ちる）。`icon_rim_brush` などは NoDrawType でリソースが無い。
- タッチ端末では、ActionWidget と枠画像を Visibility で隠し、案内の文言もタッチ用に別にする（[TouchInputUI](TouchInputUI.md)）。

## アンチパターン
- 「E で開く」を文字で書く（パッド・リマップ利用者に誤情報になる）。
- メニュー中にアイコンが消えたのを不具合と思い、`designTimeKey` をいじる。

## 関連
- [MenuInputMapping](MenuInputMapping.md)
- [TouchInputUI](TouchInputUI.md)
- [WorldSpaceWidgets](WorldSpaceWidgets.md)
