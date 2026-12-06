# fort_down_but_not_out_component.SetTimeToRevive

> 要約: 蘇生に必要な時間を設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetTimeToRevive<native><public>(NewTimeToRevive:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_down_but_not_out_component.SetTimeToRevive(7.0) → TimeToRevive を読み返す → 戻す` → `before=10.000000 afterSet=7.000000 restored=10.000000`
