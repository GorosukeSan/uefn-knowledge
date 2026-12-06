# roly_poly_spawner_device.GetActiveRolyPoly

> 要約: 現在アクティブなローリーポリーを `?roly_poly` として返す。失敗することがある（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
GetActiveRolyPoly<public>()<transacts><decides>:?roly_poly = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
