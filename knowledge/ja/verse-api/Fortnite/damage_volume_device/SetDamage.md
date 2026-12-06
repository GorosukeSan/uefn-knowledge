# damage_volume_device.SetDamage

> 要約: ボリューム内で毎ティック与えるダメージ量を設定する。`Damage` は `1` から `500` に丸められる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the damage to be applied each tick within the volume. `Damage` is clamped between `1` and `500`.
SetDamage<public>(Damage:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- `Damage` は1〜500に丸められる
