# creative_prop.GetDynamic

> 要約: `creative_prop` がダイナミック（物理関数の影響を受ける状態）かどうかを返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Get whether a ‘creative_prop’ is dynamic (affected by physics functions).
GetDynamic<native><public>()<reads>:logic
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
