# fort_vehicle.AddAgent

> 要約: `InAgent`を`fort_vehicle`に乗せようとする。空席がない場合など乗せられないときは失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Vehicles`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Attempts to add the agent to the `fort_vehicle`. If there are no empty seats, or the agent cannot otherwise be placed in the vehicle, the operation fails.
AddAgent<public>(InAgent:agent)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
