# wildlife_spawner_device.DestroySpawner

> 要約: デバイスそのものを壊す（渡した agent が壊したことになる）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Destroys this device, marking `Agent` as the destroyer of the device.
DestroySpawner<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → DestroySpawner(P) → GetAgents の数、さらに Spawn` → `agentsAfterDestroy=2 afterSpawn=2`
<!-- CHK:BEGIN -->

## 注意点
- DestroySpawner の後に Spawn しても GetAgents の数は増えなかった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

destroyspawner_example := class(creative_device):
    @editable
    Device:wildlife_spawner_device = wildlife_spawner_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人が壊したことにしてデバイスを壊す。
        Device.DestroySpawner(Agent)
```
