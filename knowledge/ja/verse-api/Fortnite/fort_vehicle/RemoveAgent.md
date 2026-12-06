# fort_vehicle.RemoveAgent

> 要約: 指定した`agent`を乗り物から降ろす。その`agent`が乗っていない場合は失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Vehicles`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Removes the specified agent from the vehicle. Fails if the agent is not in the vehicle.
RemoveAgent<public>(InAgent:agent)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
