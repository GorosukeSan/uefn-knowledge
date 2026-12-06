# add_item_query_event.AddError

> 要約: アイテム追加の問い合わせにエラーを足して、追加を断る。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
AddError<public>(Error:add_item_error):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `インベントリ側とアイテム側の両方で add_item_query_event に AddError して AddItem / CanAddItem` → `add=error(1) can=error items=0 | invVeto add=2 remove=0 equip=0 unequip=0 | itemVeto add=0 remove=0 equip=0 unequip=0`
