# log.Print

> 要約: ログに出す（log_channel ごと、レベル付き）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/Diagnostics`

## 宣言
```verse
# Print `Message` using the given log level.
(/UnrealEngine.com/Temporary/Diagnostics/log:)Print<public>(Message:string, ?Level:log_level = external {})<computes>:void = external {}

# Print `Message` diagnostic using the given log level.
(/UnrealEngine.com/Temporary/Diagnostics/log:)Print<public>(Message:diagnostic, ?Level:log_level = external {})<computes>:void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<computes>`: 純粋な計算

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `log.Print` の文字は、`Print()` と同じくセッションの Verse の出力（MCP の `GetVerseOutput`）に出た。項目の channel にはログチャンネルのクラス名（`<モジュール名>-<クラス名>` の形）が入り、`?Level := log_level.Warning` は severity が Warning になった（Print() の出力は channel が空）。
- 片側だけ確認（v44.00 実機）: `log{Channel := ...}.Print（Normal / Warning）と PrintCallStack` → `printed (see VRLOG lines)`

## 注意点
- MCP で拾うときは、`GetVerseOutput` の channel で自分のログだけを絞れる（Print() と区別できる）。
