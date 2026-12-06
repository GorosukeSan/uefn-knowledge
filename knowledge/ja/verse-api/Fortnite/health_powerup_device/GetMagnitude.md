# health_powerup_device.GetMagnitude

> 要約: パワーアップの現在の*Magnitude*を返す。ヘルスパワーアップでは、加算または減算される体力・シールドの量。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns the current *Magnitude* for the powerup.
# For the Health Powerup, this is the amount of health or shield that the powerup will add or remove,
GetMagnitude<public>()<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
