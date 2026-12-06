# fort_down_but_not_out_component.SetPercentageHealthAfterRevive

> 要約: 蘇生後に回復する体力の割合を設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetPercentageHealthAfterRevive<native><public>(NewPercentageHealthAfterRevive:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_down_but_not_out_component.SetPercentageHealthAfterRevive(0.5) → PercentageHealthAfterRevive を読み返す → 戻す` → `before=30.000002 afterSet=0.500000 restored=30.000002`
