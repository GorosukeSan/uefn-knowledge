# guard_spawner_device.GetAgents

> 要約: このデバイスが出したガードの一覧を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Get all agents created by this device.
GetAgents<public>()<transacts>:[]agent = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Despawn → Spawn → Despawn ごとの GetAgents の数` → `before=0 afterSpawn=1 afterDespawn=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# このデバイスが出したガードの一覧を返す。
getagents_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Agents := Target.GetAgents()
        Print("GetAgents: {Agents.Length} 人")
```
