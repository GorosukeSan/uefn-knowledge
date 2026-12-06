# fort_skydive_component.SetMaxAcceleration

> 要約: スカイダイブ中の最大加速度を`float`で設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetMaxAcceleration<native><public>(NewMaxAcceleration:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_skydive_component.SetMaxAcceleration(321.0) → MaxAcceleration を読み返す → 戻す` → `before=4096.000000 afterSet=321.000000 restored=4096.000000`
