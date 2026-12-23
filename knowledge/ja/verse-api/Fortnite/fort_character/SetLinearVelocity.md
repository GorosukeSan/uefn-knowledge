# fort_character.SetLinearVelocity

> 要約: `fort_character` の線形速度をメートル/秒で設定する。物理が無効なら何も起こらない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Set a ‘fort_character’s linear velocity in meters/second. Will not do anything if physics is disabled.
SetLinearVelocity<public>(LinearVelocity:(/Verse.org/SpatialMath:)vector3):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `上向き 1500 を SetLinearVelocity → 0.05 秒後の GetLinearVelocity と高さ` → `velUpAfter0.05=0.000000 roseAfter0.35=0.000000`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `落ちている間に SetLinearVelocity / ApplyLinearImpulse（質量 × 1000）/ ApplyForce（5 フレーム）で横へ押す` → 速度の読みも位置の差も 0 のまま。この島のキャラクターでは、地上でも空中でも動かなかった（理由は未確認）

## 注意点
- 物理が無効なら効果なし

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# `fort_character` の線形速度をメートル/秒で設定する。物理が無効なら何も起こらない。
setlinearvelocity_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Character.SetLinearVelocity(vector3{Forward := 0.0, Left := 0.0, Up := 100.0})
```
