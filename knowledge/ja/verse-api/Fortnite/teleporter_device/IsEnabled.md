# teleporter_device.IsEnabled

> 要約: テレポーターが有効なら成功。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
IsEnabled<override>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `IsEnabled → Disable → Enable` → `default=on afterDisable=off`
- 確認済み（v44.00 実機、IsEnabled と、Teleport でプレイヤーが動くか）: `Disable()` の後 IsEnabled は失敗し Teleport でも動かない、`Enable()` の後は成功し Teleport で teleporter の位置へ移る
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `IsEnabled を Enable・Disable・2 回ずつの後に読む（直後と 0.3 秒後）` → `| start: now=1 later=1 | off: now=0 later=0 | off2: now=0 later=0 | on: now=1 later=1 | on2: now=1 later=1 `
- 片側だけ確認（v44.00 実機）: Enable / Disable の直後（同じ処理の中）から新しい状態が読める。2 回続けて呼んでも変わらない。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isenabled_example := class(creative_device):
    @editable
    Device:teleporter_device = teleporter_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsEnabled[]):
            Print("テレポーターは有効")
        else:
            Print("テレポーターは無効")
```
