# guard_awareness_component.GetAlertLevel

> 要約: 指定した`Target`に対する現在の警戒レベル`guard_alert_level`を返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Get the current alert level for a specific target.
GetAlertLevel<native><public>(Target:entity)<reads>:guard_alert_level
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
