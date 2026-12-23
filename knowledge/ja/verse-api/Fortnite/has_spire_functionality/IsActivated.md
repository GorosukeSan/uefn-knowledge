# has_spire_functionality.IsActivated

> 要約: スパイアが起動していれば成功し、停止していれば失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# If this Spire is currently activated.
# * Succeeds if activated. Fails if deactivated
# * An activated will react to enemies and take damage
# * Becomes activated from being enabled and players entering the `Activation Distance`
IsActivated<public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `偵察の塔（scout_spire_device）を has_spire_functionality で受け、Reset → Spawn → ActivationDistance を広げる → Health を変える → Destroy → Spawn（壊れた後）→ Reset。状態とイベント` → `distance=5500.000000 | start spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | disable+spawn spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | hp50 spawned=1 activated=0 destroyed=0 hp=50.000000/500.000000 | destroy spawned=0 activated=0 destroyed=1 hp=50.000000/500.000000 | spawnAfter spawned=0 activated=0 destroyed=1 hp=50.000000/500.000000 | reset spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | ev=destroy`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# スパイアが起動していれば成功し、停止していれば失敗する（`<decides>`）。
isactivated_example := class(creative_device):
    @editable
    Spire:scout_spire_device = scout_spire_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Use(Spire)

    Use(Target:has_spire_functionality):void =
        if (Target.IsActivated[]):
            Print("IsActivated が成功した")
        else:
            Print("IsActivated が失敗した")
```
