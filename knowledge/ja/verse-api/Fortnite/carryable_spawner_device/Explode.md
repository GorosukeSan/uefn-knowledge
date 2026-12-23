# carryable_spawner_device.Explode

> 要約: キャリアブルが存在すれば爆発させる。`Agent` を渡すオーバーロードもある。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Explode the carryable, if it exists.
Explode<public>():void = external {}

# Explode the carryable, if it exists.
# Assigns the provided `agent` as the explosion instigator.
Explode<public>(Agent:agent):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、ExplodeEvent が届き IsSpawned が 0）: `Spawn → 0.5 秒 → Explode → 1 秒 → ExplodeEvent・IsSpawned` → `ev=explode spawned=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# キャリアブルが存在すれば爆発させる。`Agent` を渡すオーバーロードもある。
explode_example := class(creative_device):
    @editable
    Target:carryable_spawner_device = carryable_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Explode()
```
