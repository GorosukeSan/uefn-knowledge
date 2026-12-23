# fort_character.ApplyLinearImpulse

> 要約: キャラクターに衝撃（力積）を与える。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Apply a linear impulse to a ‘fort_character’ with units in Newton*seconds. Will not do anything if physics is disabled.
ApplyLinearImpulse<public>(LinearImpulse:(/Verse.org/SpatialMath:)vector3):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `上向き 50000 の ApplyLinearImpulse → 0.1 秒後の速度` → `v0=(L=0.000000,U=0.000000,F=0.000000) v1=(L=0.000000,U=0.000000,F=0.000000)`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `落ちている間に SetLinearVelocity / ApplyLinearImpulse（質量 × 1000）/ ApplyForce（5 フレーム）で横へ押す` → 速度の読みも位置の差も 0 のまま。この島のキャラクターでは、地上でも空中でも動かなかった（理由は未確認）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# キャラクターに衝撃（力積）を与える。
applylinearimpulse_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Character.ApplyLinearImpulse(vector3{Forward := 0.0, Left := 0.0, Up := 100.0})
```
