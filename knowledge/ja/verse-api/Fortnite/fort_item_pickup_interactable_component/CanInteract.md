# fort_item_pickup_interactable_component.CanInteract

> 要約: `Agent` がこのアイテムピックアップを操作できるか判定する。操作できなければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
CanInteract<native><override>(Agent:agent)<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き

## 挙動のまとめ
- 世界に置いた held item では成功、Disable 後は失敗、Enable 後はまた成功（確認済み（v44.00 実機）: 無効にする向きと戻す向きの 2 方向）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `世界に置いた held item の CanInteract[P]、Disable 後、Enable 後` → `inWorld canInteract=t disabled=f reEnabled=t`
- 片側だけ確認（v44.00 実機）: `持ち物に入っている held item の CanInteract[P]` → `inInventory canInteract=f`
