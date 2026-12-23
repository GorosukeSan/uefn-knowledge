# has_spire_functionality.Reset

> 要約: スパイアを初期状態に戻す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets the Spire to its initial state.
(/Fortnite.com/Devices/has_spire_functionality:)Reset<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、IsSpawned・IsDestroyed と、体力が最大へ戻ったこと）: `偵察の塔（scout_spire_device）を has_spire_functionality で受け、Reset → Spawn → ActivationDistance を広げる → Health を変える → Destroy → Spawn（壊れた後）→ Reset。状態とイベント` → `distance=5500.000000 | start spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | disable+spawn spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | hp50 spawned=1 activated=0 destroyed=0 hp=50.000000/500.000000 | destroy spawned=0 activated=0 destroyed=1 hp=50.000000/500.000000 | spawnAfter spawned=0 activated=0 destroyed=1 hp=50.000000/500.000000 | reset spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | ev=destroy`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# スパイアを初期状態に戻す。
reset_example := class(creative_device):
    @editable
    Spire:scout_spire_device = scout_spire_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Use(Spire)

    Use(Target:has_spire_functionality):void =
        Target.Reset()
```
