# disguise_device.IsAnyDisguiseApplied

> 要約: `player` に何らかのディスガイズが適用されていれば成功する（`<decides>`）。他のディスガイズデバイスやディスガイズキットによるものも含む。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Succeeds if the provided `player` has any disguise applied.
# Includes disguises applied by any disguise device, or by a disguise kit.
IsAnyDisguiseApplied<public>(Player:player)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
