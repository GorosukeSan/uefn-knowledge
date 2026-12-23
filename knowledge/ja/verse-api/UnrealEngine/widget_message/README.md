# widget_message

> 要約: `widget` が発するイベントに渡されるパラメータ構造体。`Player` と `Source` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Parameters for `event`s signalled by a `widget`.
widget_message<native><public> := struct:
    # The `player` that triggered the `event`.
    Player<native><public>:player

    # The `widget` that triggered the `event`.
    Source<native><public>:widget
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Player` | `Player<native><public>:player` | The `player` that triggered the `event`. |
| `Source` | `Source<native><public>:widget` | The `widget` that triggered the `event`. |

## 仕様（宣言）
- `widget_message<native><public> := struct`。フィールドは `Player:player`（イベントを起こしたプレイヤー）と `Source:widget`（起こした widget）の 2 つだけ。
- `Player` を使えば、全員に同じ UI を出している場面でも、押した人だけの処理ができる（プレイヤー単位の状態は `[player]...` の map で持つ）。
