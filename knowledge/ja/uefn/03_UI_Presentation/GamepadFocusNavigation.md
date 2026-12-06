# ゲームパッドのフォーカスと方向移動

> 要約: ゲームパッドで操作できるメニューを作るときの必須設定と、フォーカスが消える・届かない問題の直し方。`player_ui.SetFocus` は対象がフォーカスを受けられないと何もしない（エラーも出ない）。フォーカス中のボタンが Collapsed になるとフォーカスが消える。方向移動は「今のボタンの幅をその方向へ伸ばした帯」に重なるボタンへ移る。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（実機での記録。各項目に版を併記）

## 問題 / 背景
- `player_ui.SetFocus` は、対象がフォーカスを受けられないと**何もしない（エラーも出ない）**。
- フォーカス中のボタンが Collapsed になると、フォーカスが消え、パッドで何も操作できなくなる。
- 方向入力で目的のボタン（Close など）に移れない。ボタンごとの `navigation` 設定は MCP から作れない。

## 解決策

### 1. WBP の必須設定
- UserWidget のクラス既定値で `bIsFocusable = true`、`DesiredFocusWidget = <常に表示されるボタン>` を設定する。ルート Widget が focusable でないと `SetFocus` は効かない。
- フォーカスさせるボタン自身の Visibility は `Visible`。`SelfHitTestInvisible` だとフォーカスが入らない。
- エディタ側の保存で、これらの値が戻った事例がある。保存後に値を読み直して確認する。

### 2. SetFocus は表示後（OnShown）に呼び、状態が変わったら掛け直す
- `AddWidget` の後、表示できたと分かったところ（1 フレーム待った後など）で `SetFocus` する。`OnShown` は Epic のイベント名ではなく、このページの自作の関数名で、`AddWidget` した側がそのタイミングで呼ぶ。
- ページ切替・一覧の再生成でフォーカス先が Collapsed になったら、もう一度「開く」処理（表示中なら `SetFocus` の掛け直しだけ）を呼ぶ。
- canvas はフォーカスできないので、canvas ではなく中のボタンを直接指定する。

```verse
# 断片: OnShown は自作の関数（Epic のイベントではない）
OnShown(PlayerUI:player_ui, Menu:menu_widget):void =
    PlayerUI.SetFocus(Menu.DefaultButton)   # canvas ではなく中身のボタン
```

### 3. フォーカス先を必ず 1 つ以上残す
- 一覧が 0 件でも、「アイテムがありません」などの**ダミータイルを 1 枚出す**。
- 空き枠は Collapsed にせず、表示したまま `RenderOpacity` を下げ、押しても何もしない形にすると、グリッドが崩れず、フォーカスの到達性も保てる（[UMGVerseFieldBinding](UMGVerseFieldBinding.md)）。

### 4. 方向移動は「今のボタンの幅をその方向へ伸ばした範囲」にあるボタンへ移る
- 下入力なら、現在のボタンの横幅を真下に伸ばした帯と重なるボタンが候補になる。帯に掛からないボタンには移れない。
- 対処:
  - 目的のボタン（Close など）の当たり判定幅を広げ、左右どのボタンの真下にも掛かるようにする（例: 絵の幅の約 2 倍）。
  - 目的のボタンを、上の列と同じ StackBox に入れて縦位置・横位置を揃える（どの画面比でも真下で到達できる）。
  - 絵より大きく当たりを広げて隣の列に重ねる（絵どおりの大きさだと隣の列のボタンに移れず、数 px 重ねて移れた）。透明ボタンはフォーカスが見えないので、見える枠を別に出す。
- 商品が少ないタブで端のカードが消えると、到達経路が切れる。項目数が変わる画面では、「最少件数のとき」に到達できるかを確認する。

### 5. 重なったダイアログの下にフォーカスが逃げないようにする
- 遮蔽はマウスしか止めない。ダイアログ表示中は、下のメニューを `SetEnabled(false)` にする（[WidgetLayeringAndVisibility](WidgetLayeringAndVisibility.md)）。

### 6. パッドで決定が効かない 2 つの原因: 既定フォーカスが無い、SetFocus の時点でボタンが非表示（片側だけ確認: コード・WBP の読み取り。実機は未確認）
- (1) クラス既定値が `bIsFocusable = false` / `desiredFocusWidget = None` のままだった。`ObjectToolset.SetProperties(<WBP>.Default__<WBP>_C)` で `true` / ボタン名を設定 → Compile → 保存する（1 の値が戻らないか保存後に読み直す）。
- (2) `ShowUI`（ここで `SetFocus`）を呼んだ後で OK ボタンの表示フラグを true にしていたため、フォーカスを当てる時点でボタンが Collapsed だった。表示状態を先に決めてから `SetFocus` する。
- 最初のフォーカスは、WBP クラス既定値の `desiredFocusWidget` で決まる。Verse 側の `SetFocus` は WBP を指すだけで、どのボタンかは WBP 任せ（初期フォーカスの変更に Verse は要らない）。

### 7. Verse からフォーカスするボタンを指定する（片側だけ確認: 実装で確認。別方式の実機は未確認）
- ボタンごとの移動先指定（`navigation`）は `ListProperties` に出ず、`GetProperties` も「could not be read」になり、MCP から読み書きできない。B ボタンは使えない（[MenuInputMapping](MenuInputMapping.md)）。
- Verse から UMG 内のボタンへ直接フォーカスを当てる方法は無い（v43.00 時点）。`AddViewCondition` の実行先に destinationContext = ウィジェットのボタンと `SetFocus` を渡し、引数なし関数として作る（int の `SpotlightFocusRequest` 1000〜1999 → 各ボタン、のように合図を割り当てる）。
- ただし、マウスからパッドに持ち替えた瞬間に、CommonUI が `Focused desired target <WBP>` で既定ボタンへ当て直す。`PreferredInputMethod` を 0.25 秒ごとに見て、パッドへ変わったらもう一度フォーカスを移す（入力方法変更の通知は Verse に無い。[TouchInputUI](TouchInputUI.md)）。会話を閉じた直後の `SetFocus` は、メニューが有効に戻る前に届いて外れる可能性がある（未検証: 推測）。

### 8. 買えないときも購入ボタンを無効にしない（片側だけ確認: 実装と読み戻し。パッド操作は未確認）
- ボタンを無効にすると、パッドのフォーカスが外れる。ボタンは常に有効にし、払えるかは押された時点で判定してエラー音を出す（ダイアログ中に所持金が増えても買える）。
- エラー音は、確定音と同じ経路に別の `audio_component` を置くと、先に受けた側が知らせを消費して、成功したときにエラー音が鳴りうる。メニューの配下に置かず、ワールドに 1 つ置いて共用する。音は `UEFN_Expose_CreativeSounds` で公開されている Creative の音（`Target_Error_Cue` など）から選ぶ。`SetClassicDeviceOption` が拒否する場合は、`audio` プロパティに直接入れる。

## アンチパターン
- 装飾目的でボタンを `SelfHitTestInvisible` にする（フォーカス不可になる）。
- `SetFocus(canvas)` を呼んで効いたと思い込む。
- 0 件の一覧で何も出さない（フォーカス喪失で、閉じる操作すらできなくなる）。

## 関連
- [MenuInputMapping](MenuInputMapping.md)
- [TouchInputUI](TouchInputUI.md)
- [WidgetLayeringAndVisibility](WidgetLayeringAndVisibility.md)
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
