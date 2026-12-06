# Verse から UMG アニメを再生する（View Binding の Condition）

> 要約: Verse から WBP のアニメーション（カットイン、押下演出、カードの出入り）を再生したいときの方法。名前で再生する API は（v43.12 時点では）無いので、Verse フィールドの値変化を View Binding の Condition で拾う。Condition が発火しない原因（Equal 条件、AddWidget 直後の書き込み、bCompile、隠れたウィジェット）もまとめる。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（項目ごとに印を付けた）

## 問題 / 背景
- Verse の widget API は Visibility / Enabled / 親取得程度で、**UMG アニメを名前で再生する API は無い**（v43.12 時点）。
- Condition を作ったのに再生されない事例が複数あった。

## 解決策

### 1. int フィールド + View Binding の Condition（More Than 0）
- WBP に int の Verse フィールド（例 `PlayInTrigger`）を作り、View Bindings の +Add Condition で「More Than 0」→ Queue Play Animation。
- `Equal 0` 等の一致条件にすると、値が 1, 2, 3… と増えるため一度も成立しない。
- 同じ Widget で繰り返し再生するなら、1 / 2 を交互に書く、または毎回 Widget を新規作成して 0→1 にする。

```verse
# 断片
ShowCutIn(PlayerUI:player_ui)<suspends>:void =
    W := W_CutIn{}
    PlayerUI.AddWidget(W, player_ui_slot{ZOrder := 1000, InputMode := ui_input_mode.None})
    defer:
        PlayerUI.RemoveWidget(W)
    Sleep(0.1)                 # 追加直後の変更は初期値扱いで Condition が発火しない
    set W.PlayInTrigger = 1
    Sleep(CutInSeconds)
```
- 前後: `PlayerUI` は `GetPlayerUI[Player]`、`CutInSeconds` は `@editable` の `float`、呼ぶ側は `spawn{ShowCutIn(PlayerUI)}`（`W_CutIn` は WBP 由来の型なので型チェックできず、断片のまま）。

#### 初回だけ再生する場合 / 繰り返し再生する場合
- 初回だけ（0→1）: 上の `ShowCutIn` のように、毎回 Widget を作って `PlayInTrigger` を 0 から 1 にする。Condition は「More Than 0」でよい。
- 繰り返し（同じ Widget）: 値を 1 と 2 の交互にし、Condition は「=1」「=2」のそれぞれで再生する（節 6）。

```verse
# 断片: 繰り返し再生。Flip は呼ぶ側が持つ `var Flip:int = 1`、W は表示中の WBP
PlayAgain():void =
    set Flip = if (Flip = 1) then 2 else 1
    set W.PlayInTrigger = Flip
```

### 2. Widget 追加直後の値変更は待ってから
- `AddWidget` 直後に値を変えると初期値として扱われ、Condition が発火しないことがある。**0.1 秒待ってから**書く。未検証: 0.1 秒は経験値（直後だと拾わない想定の保険）。

### 3. Condition の bCompile を確認する
- 新しく作った Condition が `bCompile = false`（エディタ表示のみで実行時にコンパイルされない）になっていて再生されなかった事例がある。再生されないときはまずここを見る。

### 4. 終了状態と後始末
- UMG アニメは終了時の値が残る。再利用する枠は「戻し用アニメ」で初期化してから使う。
- 消すアニメは**見えない状態で終わる**ように作り、終わってから Widget を外す（外した瞬間のチラつきを防ぐ）。
- 子ウィジェットの並べ替えは v43.12 時点では Verse から不可。リストを詰めるときは中身（フィールド値）を書き写して詰める。

### 5. 隠れた（Collapsed な）ウィジェットでは戻しのアニメが効かず、値が戻らないことがある（未検証: 原因は確定していない）
- 「クリア演出 → 枠が空く（Collapsed）→ 次のカードが同じ枠に入る」の流れで、次のカードが不透明度 0 のまま見えなくなった。戻しは Condition のアニメで予約する作りだった。PC で起きなかった理由は分かっていない。
- 対策の方向（いずれも未検証）: 表示した後に予約する順にする、枠を Collapsed にせず空表示にする、戻しをアニメではなく値（RenderOpacity 等）のバインドで行う。

### 6. Condition の落とし穴: `UserWidget.PlaySound` は使えない・アニメ重なりは Stop を足し、合図は 1 / 2 の交互（片側だけ確認（v43.10、実機のみ））
- MCP では作れても、`UserWidget.PlaySound` を Condition の実行先にすると、コンパイルで「条件を生成できませんでした」（日本語表示のエディタでの文言）。SE は Audio Player で鳴らす。
- アニメ重なり（クリア演出 1.5 秒の最中に次のカードが差し替わり、透明が残る）: `QueueStopAnimation` を同じ合図の Condition に足し、`bRestoreState` を false にして、「止める → リセットのアニメが初期の見た目を書く」に統一する。再生の合図は +1 ではなく 1 / 2 の交互にし、Condition が「=1」「=2」を拾う（節 1 の「Equal だと成立しない」は増え続ける場合の話で、交互にするなら一致条件でよい）。
- Verse 側は演出長 + 0.1 秒の余裕を持って入れ替え、入れ替えの合図は 1 枠 1 回に、次のフレームでまとめる。Condition を足した直後の int 変更は拾わないことがあるので、0.1 秒待ってから上げる。
- Condition でパッドのフォーカスを移す方法は [GamepadFocusNavigation](GamepadFocusNavigation.md) の 7。

## アンチパターン
- Condition を「Equal 1」にしてカウンタを増やし続ける。
- AddWidget と同じフレームでトリガー値を書く。
- アニメ途中で RemoveWidget して途切れた見た目になる。

## 関連
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md)
- [GamepadFocusNavigation](GamepadFocusNavigation.md)
- [UMGHitTestAndLayout](UMGHitTestAndLayout.md)
