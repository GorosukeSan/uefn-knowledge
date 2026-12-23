# supply_drop_spawner_device.Open

> 要約: ロック状態にかかわらず、サプライクレートを開く。`Agent` が開く操作のインスティゲーターになる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Opens the supply crate, ignoring the locked or unlocked state. `Agent` acts as the instigator of the open action.
Open<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Spawn(P) → 8 秒待つ間のイベント → Lock → Unlock → Open(P) → DestroyBalloon → DestroySpawnedDrops → 1 秒 → イベント` → `after8s ev=[] | after destroy ev=[balloonPopped,landed,crateDestroyed]`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

open_example := class(creative_device):
    @editable
    Device:supply_drop_spawner_device = supply_drop_spawner_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # ロックされていても開く。
        Device.Open(Agent)
```
