# vehicle_mod_box_spawner_device.GetCurrentIndex

> 要約: 今の MOD の番号を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the current index `int` in the device's list of mod boxes. This value is set whenever the device spawns a new mod box.
# * The device's list starts with `0` for Custom List Mod 1.
# * If *Possible Mods* is not set to `Custom List` or the device has never spawned a mod box, `int` will be `-1`.
GetCurrentIndex<public>()<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetCurrentIndex` → `index=-1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getcurrentindex_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Print("今の MOD 番号 {Device.GetCurrentIndex()}")
```
