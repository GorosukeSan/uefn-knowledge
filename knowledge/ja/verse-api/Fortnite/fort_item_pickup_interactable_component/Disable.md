# fort_item_pickup_interactable_component.Disable

> 要約: このコンポーネントを無効にする。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
Disable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `Disable した pickup で IsEnabled と Succeed[P]（拾えるか）` → `disabled isEnabled=f succeed=fail itemIn=none`
