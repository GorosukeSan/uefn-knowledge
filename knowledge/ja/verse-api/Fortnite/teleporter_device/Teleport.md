# teleporter_device.Teleport

> 要約: agent をこのテレポーターの位置へ送る。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Teleport `Agent` to this device.
Teleport<public>(Agent:agent):void = external {}

@available {MinUploadedAtFNVersion := 4300}
# Teleport `Prop` to this device.
Teleport<public>(Prop:creative_prop):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `プレイヤーを Teleport → 移動量と、デバイスとの距離` → `moved=1952.908582 distToDevice=77.149998`
- 確認済み（v44.00 実機、IsEnabled と、Teleport でプレイヤーが動くか）: teleporter から 6748.5 離れたプレイヤーに、Disable 中の `Teleport` → 距離そのまま（動かない）、Enable 後の `Teleport` → 距離 77.15（teleporter の位置へ移る）。`Activate`（行き先のリンクなし）では動かなかった
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

teleport_example := class(creative_device):
    @editable
    Device:teleporter_device = teleporter_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人をこのテレポーターの位置へ送る。
        Device.Teleport(Agent)
```
