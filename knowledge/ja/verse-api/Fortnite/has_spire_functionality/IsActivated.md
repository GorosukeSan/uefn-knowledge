# has_spire_functionality.IsActivated

> 要約: スパイアが起動していれば成功し、停止していれば失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# If this Spire is currently activated.
# * Succeeds if activated. Fails if deactivated
# * An activated will react to enemies and take damage
# * Becomes activated from being enabled and players entering the `Activation Distance`
IsActivated<public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
