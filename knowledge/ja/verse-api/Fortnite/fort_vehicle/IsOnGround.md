# fort_vehicle.IsOnGround

> 要約: `fort_vehicle`が地面の上にあれば成功する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Vehicles`

## 宣言
```verse
# Succeeds if this `fort_vehicle` is standing on ground.
IsOnGround<public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、止まっているとき・持ち上げた直後・着地後で IsInAir と逆）: `止まっているとき → 10m 上へ TeleportTo して 0.2 秒後 → 3 秒後 の IsOnGround / IsInAir / IsInWater` → `rest ground=1 air=0 water=0 | teleport=1 dz=982.626826 ground=0 air=1 water=0 | after3s ground=1 air=0 water=0`

## 例
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `fort_vehicle`が地面の上にあれば成功する（`<decides>`）。
isonground_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
        then:
            if (Vehicle.IsOnGround[]):
                Print("IsOnGround が成功した")
            else:
                Print("IsOnGround が失敗した")
```
