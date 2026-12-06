# fort_strafe_component.SetTargetLock

> 要約: 向き続ける相手（entity）を設定する。false で外す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetTargetLock<native><public>(NewTargetLock:?entity)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetTargetLock(option{T}) → TargetLock → SetTargetLock(false)` → `afterSet=set afterClear=none`
