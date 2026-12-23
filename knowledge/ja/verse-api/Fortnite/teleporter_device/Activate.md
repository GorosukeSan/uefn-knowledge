# teleporter_device.Activate

> 要約: このデバイスを使って `Agent` をターゲットグループへテレポートする。`creative_prop` を取るオーバーロードもある。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Teleport `Agent` to the target group using this device.
Activate<public>(Agent:agent):void = external {}

@available {MinUploadedAtFNVersion := 4300}
# Teleport `Prop` to the target group using this device.
Activate<public>(Prop:creative_prop):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Disable → IsEnabled → Teleport(プレイヤー) → Enable → IsEnabled → Teleport → 戻す → Activate → 戻す（teleporter までの距離）` → `dist0=6748.520507 disabled(enabled=0) teleport->dist=6748.520507 enabled(enabled=1) teleport->dist=77.149998 activate->dist=6748.520507 back=6748.520507`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

activate_example := class(creative_device):
    @editable
    Device:teleporter_device = teleporter_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人をターゲットグループへテレポートする。
        Device.Activate(Agent)
```
