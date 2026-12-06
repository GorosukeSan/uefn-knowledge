# fort_glide_component.SetMaxLateralSpeed

> 要約: 滑空中の横方向の最大速度を設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetMaxLateralSpeed<native><public>(NewMaxLateralSpeed:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_glide_component.SetMaxLateralSpeed(1500.0) → MaxLateralSpeed を読み返す → 戻す` → `before=1800.000000 afterSet=1500.000000 restored=1800.000000`
