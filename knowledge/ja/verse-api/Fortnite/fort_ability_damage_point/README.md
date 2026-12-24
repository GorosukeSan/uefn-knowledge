# fort_ability_damage_point

> 要約: 能力の決まった時刻に、対象へダメージを与える要素です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
振りかぶって0.3秒後に当たる、といった攻撃に使います。誰に当たるかはこの要素ではなく、能力の側で決めます。前方の人なら、[扇形の照準](../fort_wedge_ability_target_query/README.md)を`TargetQuery`に入れます。

## 使い方
ボタンを押した人が、前方をなぎ払う例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Abilities }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# ボタンを押した人が、0.3秒後に前方4mをなぎ払う
sweep_attack_device := class(creative_device):
    @editable
    Button:button_device = button_device{}

    @editable
    DamageAmount:float = 40.0

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Body := Agent.GetFortCharacter[].GetEntity[]):
            Sweep(Body)

    Sweep(Body:entity):void =
        Hit := fort_ability_damage_point:
            Time := 0.3
            Amount := DamageAmount
            Behavior := fort_damage_behavior.EffectiveDamage
        Ability := fort_template_ability{}
        set Ability.AbilityElements = array{Hit}
        set Ability.TargetQuery = option:
            fort_wedge_ability_target_query:
                Targets := array{fort_target_query_affiliation.Hostile}
                Radius := 400.0
                Angle := DegreesToRadians(90.0)
                Height := 200.0
        Context := ability_context{}
        set Context.Instigator = option{Body}
        Used := Ability.Use(Body, Context)
        if (not Used?):
            Print("使えなかった")
```

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_damage_point<native><public> := class<concrete>(fort_ability_timeline_element_point):
    @editable_number(float) {MinValue := option {0.000000}}
    Amount<native><public>:float = external {}

    @editable {}
    Behavior<native><public>:fort_damage_behavior = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Amount` | `float` | ダメージの量。0以上。 |
| `Behavior` | `fort_damage_behavior` | 体力とシールドのどちらを減らすか（[fort_damage_behavior](../fort_damage_behavior/README.md)）。 |

## 関連
- [fort_template_ability](../fort_template_ability/README.md)
