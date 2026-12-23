# vehicle_mod_box_settings.ApplyDefaultVisuals

> 要約: モッドボックスの見た目の設定をリセットし、関連付けられたモッドボックスを既定の（カスタマイズされていない）見た目に戻す。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Reset visual settings and make the associated mod box use its default non-customized visuals.
# * Fails if this is a custom list entry set to `Empty Slot`.
ApplyDefaultVisuals<public>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ModBoxOverallSettings: PaintColor・IconScale を設定 → ApplyDefaultVisuals[] → 読み返し。ModBoxCustomListSettings の数` → `default 00 scale=1.000000 | set 00 scale=1.000000 | apply=0 00 scale=1.000000 | customList=0`

## 注意点
- カスタムリストのエントリが `Empty Slot` に設定されている場合は失敗する。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

applydefaultvisuals_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Settings := Device.ModBoxOverallSettings
        if (Settings.ApplyDefaultVisuals[]):
            Print("既定の見た目に戻した")
        else:
            Print("カスタムリストに空きスロットがあり戻せない")
```
