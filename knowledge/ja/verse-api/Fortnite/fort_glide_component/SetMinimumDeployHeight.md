# fort_glide_component.SetMinimumDeployHeight

> 要約: グライダーを展開できる最低高度を設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetMinimumDeployHeight<native><public>(NewMinimumDeployHeight:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_glide_component.SetMinimumDeployHeight(800.0) → MinimumDeployHeight を読み返す → 戻す` → `before=576.000000 afterSet=800.000000 restored=576.000000`
