# vehicle_mod_box_settings.ApplyDefaultVisuals

> 要約: モッドボックスの見た目の設定をリセットし、関連付けられたモッドボックスを既定の（カスタマイズされていない）見た目に戻す。失敗することがある（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Reset visual settings and make the associated mod box use its default non-customized visuals.
# * Fails if this is a custom list entry set to `Empty Slot`.
ApplyDefaultVisuals<public>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 注意点
- カスタムリストのエントリが `Empty Slot` に設定されている場合は失敗する。
