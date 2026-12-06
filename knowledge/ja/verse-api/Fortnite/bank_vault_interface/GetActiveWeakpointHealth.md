# bank_vault_interface.GetActiveWeakpointHealth

> 要約: アクティブなウィークポイントの体力を `float` で返す。アクティブなものがなければ失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Get active weakpoint's health. If there is no active weakpoint, returns false.
GetActiveWeakpointHealth<public>()<transacts><decides>:float
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
