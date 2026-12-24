# fort_strafeable

> 要約: 横歩きや後ろ歩きをどれくらい遅くするかを決めるインターフェースです。`fort_locomotion_component`と`fort_crouch_component`から使えます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使い方
値は、前に進む速さに掛ける倍率です。`1.0`にすると、どの向きへも同じ速さで動けます。次の例は、横と後ろの減速をなくします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

RemoveStrafeSlowdown(Agent:agent):void =
    if (Locomotion := Agent.GetFortCharacter[].GetEntity[].GetComponent[fort_locomotion_component]):
        Locomotion.SetSidewaysSpeedModifier(1.0)
        Locomotion.SetBackwardSpeedModifier(1.0)
```

デフォルトは、横が0.8、後ろが0.65です。引きながら撃つ動きを弱くしたいなら、後ろの値を下げます。

## 動きと注意点
- 0〜1の範囲に収まります。`3.0`を渡しても`1.0`になるので、後ろ歩きを前より速くはできません（v44.00）。
- 効くのは、小走りと走りのときです。歩いているときは、どの向きでも同じ速さです。
- しゃがんでいるときの倍率は別なので、`fort_crouch_component`のほうも変えます。
- リスポーンするとキャラクターの`entity`が替わるので、そのたびに設定し直します。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Implemented by movement components whose ground speed depends on the angle between the movement direction and the character's facing. Applies while jogging or running; walking keeps full speed.
fort_strafeable<native><public> := interface<epic_internal>:
    var<private> SidewaysSpeedModifier<public>:float

    SetSidewaysSpeedModifier<public>(NewSidewaysSpeedModifier:float)<transacts>:void

    var<private> BackwardSpeedModifier<public>:float

    SetBackwardSpeedModifier<public>(NewBackwardSpeedModifier:float)<transacts>:void
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `SidewaysSpeedModifier` | `float` | 横へ動くときの倍率 |
| `BackwardSpeedModifier` | `float` | 後ろへ動くときの倍率 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetSidewaysSpeedModifier` | 横の倍率を変える |
| `SetBackwardSpeedModifier` | 後ろの倍率を変える |

## 関連
- [fort_locomotion_component](../fort_locomotion_component/README.md)
- [fort_crouch_component](../fort_crouch_component/README.md)
