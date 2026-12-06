# fort_skydive_component.SetFreeFallLateralFriction

> 要約: FreeFallLateralFriction を設定する（公開フィールド FreeFallLateralFriction で読める）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetFreeFallLateralFriction<native><public>(NewFreeFallLateralFriction:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_skydive_component.SetFreeFallLateralFriction(0.2) → FreeFallLateralFriction を読み返す → 戻す` → `before=0.800000 afterSet=0.200000 restored=0.800000`
