# overlord_spire_device.IsDestroyed

> 要約: スパイアの体力が0になっていれば成功する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Succeeds if this Spire's health has reached 0. Fails otherwise
IsDestroyed<override>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `IsDestroyed[]` → `false`
