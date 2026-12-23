# fort_character.GetLinearVelocity

> 要約: `fort_character` の線形速度をメートル/秒で返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Returns a ‘fort_character’s linear velocity in meters/second.
GetLinearVelocity<public>()<reads>:(/Verse.org/SpatialMath:)vector3
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `立って止まっているときの GetLinearVelocity` → `standing=(L=0.000000,U=0.000000,F=0.000000)`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `20m 上へ TeleportTo して落とす` → 位置の差から測った速さは約 -1061cm/s なのに、GetLinearVelocity の Up は約 -8.6。※ 落下の速さはそのままは読めなかった（理由は未確認）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `fort_character` の線形速度をメートル/秒で返す。
getlinearvelocity_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Value := Character.GetLinearVelocity()
            Print("GetLinearVelocity: {Value.Forward}, {Value.Left}, {Value.Up}")
```
