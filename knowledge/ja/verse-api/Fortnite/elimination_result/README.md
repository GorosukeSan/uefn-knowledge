# elimination_result

> 要約: `fort_character` のエリミネーションイベントの結果データ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Result data for `fort_character` elimination events.
elimination_result<native><public> := struct<epic_internal>:
    # The `fort_character` eliminated from the match by `EliminatingCharacter`.
    EliminatedCharacter<native><public>:fort_character

    # `fort_character` that eliminated `EliminatedCharacter` from the match. `EliminatingCharacter` will be false when `EliminatedCharacter` was eliminated through non-character actions, such as environmental damage.
    EliminatingCharacter<native><public>:?fort_character
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `EliminatedCharacter` | `EliminatedCharacter<native><public>:fort_character` | The `fort_character` eliminated from the match by `EliminatingCharacter`. |
| `EliminatingCharacter` | `EliminatingCharacter<native><public>:?fort_character` | `fort_character` that eliminated `EliminatedCharacter` from the match. `EliminatingCharacter` will be false when `EliminatedCharacter` was eliminated through no |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
