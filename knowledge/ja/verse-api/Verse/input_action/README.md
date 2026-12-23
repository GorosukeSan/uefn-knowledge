# input_action

> 要約: 入力アクションを表すパラメトリッククラス `input_action`。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Assets`

## 宣言
```verse
input_action<native><public>(t:type) := class<allocates><unique><computes><epic_internal>:
    (/Verse.org/Assets/input_action:)Assets_input_action_Variance<private>():tuple(t) = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Assets_input_action_Variance](Assets_input_action_Variance.md) |  |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。
