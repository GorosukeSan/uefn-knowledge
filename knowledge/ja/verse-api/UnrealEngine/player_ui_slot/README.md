# player_ui_slot

> 要約: `widget` を作成するときの設定構造体。`ZOrder` と入力モード `InputMode` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# `widget` creation configuration options.
player_ui_slot<native><public> := struct:
    # Controls `widget` rendering order. Greater values will be draw in front of lesser values.
    ZOrder<native><public>:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}

    # Controls `widget` input event consumption.
    InputMode<native><public>:ui_input_mode = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ZOrder` | `ZOrder<native><public>:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}` | Controls `widget` rendering order. Greater values will be draw in front of lesser values. |
| `InputMode` | `InputMode<native><public>:ui_input_mode = external {}` | Controls `widget` input event consumption. |

## 仕様（宣言）
- `canvas_slot.ZOrder` と同じ範囲の型だが別の意味: こちらは画面全体（プレイヤーごとの `player_ui`）の中での前後、`canvas_slot` はその canvas の子同士の前後。
