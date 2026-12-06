# carryable_spawner_device.ForcePlayerToCarry

> 要約: 指定した `player` にキャリアブルを持たせ、手元へテレポートする。ビークル内など持てない状態や、デバイスのフィルターを通らない場合は無視される。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Forces the carryable to be carried by the provided `player`, teleporting it into their hands.
# If not in a viable state to carry the item (such as in a vehicle), or if the `player` fails the device's filters, it is ignored.
ForcePlayerToCarry<public>(Player:player):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
