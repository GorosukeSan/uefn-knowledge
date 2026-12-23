# input_events.ControlInput_input_events_Variance

> 要約: `input_events` の型の分散を表す内部用の関数。`tuple(t, t, t, t)` を返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/ControlInput`

## 宣言
```verse
(/UnrealEngine.com/ControlInput/input_events:)ControlInput_input_events_Variance<private>():tuple(t, t, t, t) = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 実機の対象外（v44.00）: `<private>` の内部用の関数（型の分散をコンパイラに伝えるためのもの）。

## 注意点
- `<private>` のため、ユーザーコードからは呼べない。
