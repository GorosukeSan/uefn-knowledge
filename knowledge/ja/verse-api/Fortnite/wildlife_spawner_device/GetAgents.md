# wildlife_spawner_device.GetAgents

> 要約: このデバイスが出した野生動物の一覧を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Get all agents created by this device.
GetAgents<public>()<transacts>:[]agent = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn ×2 → GetAgents の数 → Despawn 後` → `after2Spawns=2 afterDespawn=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

getagents_example := class(creative_device):
    @editable
    Device:wildlife_spawner_device = wildlife_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Animals := Device.GetAgents()
        Print("出ている野生動物: {Animals.Length} 体")
```
