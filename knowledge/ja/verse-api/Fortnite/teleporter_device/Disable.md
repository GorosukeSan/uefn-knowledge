# teleporter_device.Disable

> 要約: このデバイスを無効にする。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
Disable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、IsEnabled と、Teleport でプレイヤーが動くか）: `Disable → IsEnabled → Teleport(プレイヤー) → Enable → IsEnabled → Teleport → 戻す → Activate → 戻す（teleporter までの距離）` → `dist0=6748.520507 disabled(enabled=0) teleport->dist=6748.520507 enabled(enabled=1) teleport->dist=77.149998 activate->dist=6748.520507 back=6748.520507`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `IsEnabled を Enable・Disable・2 回ずつの後に読む（直後と 0.3 秒後）` → `| start: now=1 later=1 | off: now=0 later=0 | off2: now=0 later=0 | on: now=1 later=1 | on2: now=1 later=1 `

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:teleporter_device = teleporter_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
