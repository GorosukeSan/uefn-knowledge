# has_spire_functionality.Spawn

> 要約: スパイアをスポーンさせ、表示してコリジョンを有効にする。すでにスポーン済み、または破壊済みの場合は何もしない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawns the Spire, causing it to become visible and enabling collision
# *  Does nothing if the Spire is already spawned or destroyed
Spawn<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `偵察の塔（scout_spire_device）を has_spire_functionality で受け、Reset → Spawn → ActivationDistance を広げる → Health を変える → Destroy → Spawn（壊れた後）→ Reset。状態とイベント` → `distance=5500.000000 | start spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | disable+spawn spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | hp50 spawned=1 activated=0 destroyed=0 hp=50.000000/500.000000 | destroy spawned=0 activated=0 destroyed=1 hp=50.000000/500.000000 | spawnAfter spawned=0 activated=0 destroyed=1 hp=50.000000/500.000000 | reset spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | ev=destroy`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# スパイアをスポーンさせ、表示してコリジョンを有効にする。すでにスポーン済み、または破壊済みの場合は何もしない。
spawn_example := class(creative_device):
    @editable
    Spire:scout_spire_device = scout_spire_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Use(Spire)

    Use(Target:has_spire_functionality):void =
        Target.Spawn()
```
