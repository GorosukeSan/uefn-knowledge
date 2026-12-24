# fort_leashable

> 要約: ガードのNPCを、決めた場所や人の近くから離れないようにする型です。非推奨なので、新しく書くときは`guard_actions_component`の`Tether`を使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 置き換え方
| 今までの書き方 | これからの書き方 |
| --- | --- |
| `SetLeashPosition(位置, 内側, 外側)` | `Tether(位置, 半径)` |
| `SetLeashAgent(人, 内側, 外側)` | `Tether(entity, 半径)` |
| `ClearLeash()` | `Untether()` |

次の例は、[guard_actions_component](../guard_actions_component/README.md)で、出てきた場所から10m以内にとどめます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

stay_near_behavior := class(npc_behavior):
    # 離れてよい距離（cm）
    @editable
    Radius:float = 1000.0

    OnBegin<override>()<suspends>:void =
        if (Npc := GetAgent[], Actions := Npc.GetComponent[guard_actions_component]):
            Actions.Tether(Npc.GetGlobalTransform().Translation, Radius)
            Actions.RoamAround()
```

このクラスは、NPCのキャラクター定義に指定します。`guard_actions_component`はガード種のNPC専用で、Custom種では何も起きません。

## 動きと注意点
- 半径は2つともcmで、0〜20000です。外側は内側以上にします。
- `Character.GetFortLeashable[]`は失敗することがあります。デフォルトの設定のAIスポナーから出したNPCでは取れませんでした（v44.00）。

## 宣言
```verse
@deprecated {Message := "Use `guard_actions_component` instead."}
fort_leashable<public> := interface<epic_internal>:
    @deprecated {Message := "Use `guard_actions_component.Tether` instead."}
    # Set custom leash position.
    #  'InnerRadius' ranges from 0.0 to 20000.0 (in centimeters).
    #  'OuterRadius' ranges from 0.0 to 20000.0 (in centimeters) and no less than 'InnerRadius'.
    SetLeashPosition<public>(Location:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, InnerRadius:float, OuterRadius:float):void

    @deprecated {Message := "Use `guard_actions_component.Tether` instead."}
    # Set the agent to be the new center of the leash.
    #  'InnerRadius' ranges from 0.0 to 20000.0 (in centimeters).
    #  'OuterRadius' ranges from 0.0 to 20000.0 (in centimeters) and no less than 'InnerRadius'.
    SetLeashAgent<public>(Agent:agent, InnerRadius:float, OuterRadius:float):void

    @deprecated {Message := "Use `guard_actions_component.Untether` instead."}
    # Removes the current leash.
    ClearLeash<public>():void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetLeashPosition` | 位置を中心につなぐ |
| `SetLeashAgent` | 人を中心につなぐ |
| `ClearLeash` | つなぐのをやめる |

## 関連
- [guard_actions_component](../guard_actions_component/README.md)
