# fort_sprint_component.SetSprintJumpEnergyCost

> 要約: SprintJumpEnergyCost を設定する（公開フィールド SprintJumpEnergyCost で読める）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetSprintJumpEnergyCost<native><public>(NewSprintJumpEnergyCost:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_sprint_component.SetSprintJumpEnergyCost(4.0) → SprintJumpEnergyCost を読み返す → 戻す` → `before=20.000000 afterSet=4.000000 restored=20.000000`
