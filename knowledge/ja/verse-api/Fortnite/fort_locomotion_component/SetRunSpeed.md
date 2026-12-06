# fort_locomotion_component.SetRunSpeed

> 要約: 走る速度を設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetRunSpeed<native><public>(NewRunSpeed:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_locomotion_component.SetRunSpeed(345.0) → RunSpeed を読み返す → 戻す` → `before=550.000000 afterSet=345.000000 restored=550.000000`
