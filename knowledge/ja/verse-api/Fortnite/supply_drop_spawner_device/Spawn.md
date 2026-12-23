# supply_drop_spawner_device.Spawn

> 要約: まだスポーンしていなければ、サプライドロップをスポーンする。*Owning Team* は `Agent` のチームに設定される。`Agent` を渡さないオーバーロードもある。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawns a supply drop provided one hasn't already spawned. *Owning Team* is set to `Agent`'s team.
Spawn<public>(Agent:agent):void = external {}

# Spawns a supply drop provided one hasn't already spawned.
Spawn<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Spawn(P) → 8 秒待つ間のイベント → Lock → Unlock → Open(P) → DestroyBalloon → DestroySpawnedDrops → 1 秒 → イベント` → `after8s ev=[] | after destroy ev=[balloonPopped,landed,crateDestroyed]`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawn_example := class(creative_device):
    @editable
    Device:supply_drop_spawner_device = supply_drop_spawner_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人のチームを所有チームにしてスポーンする。
        Device.Spawn(Agent)
```
