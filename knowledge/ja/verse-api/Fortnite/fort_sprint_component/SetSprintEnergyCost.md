# fort_sprint_component.SetSprintEnergyCost

> 要約: SprintEnergyCost を設定する（公開フィールド SprintEnergyCost で読める）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetSprintEnergyCost<native><public>(NewSprintEnergyCost:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_sprint_component.SetSprintEnergyCost(3.0) → SprintEnergyCost を読み返す → 戻す` → `before=15.000000 afterSet=3.000000 restored=15.000000`
