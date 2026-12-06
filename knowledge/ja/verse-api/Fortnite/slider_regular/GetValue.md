# slider_regular.GetValue

> 要約: スライダーの現在値を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Gets the value of the slider.
GetValue<native><public>():float
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `DefaultValue 3 / 0〜10 / 0.5 で作って読む（画面に出す前）` → `value=3.000000 min=0.000000 max=10.000000 step=0.500000`
