# widget_message

> 要約: `widget` が発するイベントに渡されるパラメータ構造体。`Player` と `Source` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Parameters for `event`s signalled by a `widget`.
widget_message<native><public> := struct:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Player` | `Player<native><public>:player` | The `player` that triggered the `event`. |
| `Source` | `Source<native><public>:widget` | The `widget` that triggered the `event`. |
