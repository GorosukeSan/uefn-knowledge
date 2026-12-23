# vfx_creator_device.SpawnAt

> 要約: `Agent` の位置にエフェクトをスポーンする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawns the effect at `Agent`'s location. This option is only valid if *Stick to Player* is enabled.
SpawnAt<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SpawnAt(P) → Remove(P)` → `no error`
<!-- CHK:BEGIN -->

## 注意点
- *Stick to Player* が有効な場合のみ有効。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawnat_example := class(creative_device):
    @editable
    Device:vfx_creator_device = vfx_creator_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人の位置にエフェクトを出す。
        Device.SpawnAt(Agent)
```
