# fort_character.GetViewLocation

> 要約: `fort_character` が見ている、または狙っている位置を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Returns the location where this `fort_character` is looking or aiming from.
GetViewLocation<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetViewLocation と、キャラクターの entity の位置` → `view=(X=-459.000000,Y=126.000000,Z=171.000000) entity=(L=-3.283064,U=102.849461,F=-245.795120)`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `fort_character` が見ている、または狙っている位置を返す。
getviewlocation_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Value := Character.GetViewLocation()
            Print("GetViewLocation: {Value.X}, {Value.Y}, {Value.Z}")
```
