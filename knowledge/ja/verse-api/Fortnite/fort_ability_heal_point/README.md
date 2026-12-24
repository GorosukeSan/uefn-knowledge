# fort_ability_heal_point

> 要約: 能力の決まった時刻に、対象を回復する要素です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
誰を回復するかは、[fort_template_ability](../fort_template_ability/README.md)の`TargetQuery`で決めます。使った本人なら`fort_self_ability_target_query`、狙った味方なら[照準](../fort_reticle_ability_target_query/README.md)です。

1つ入れれば1回回復します。少しずつ回復させたいなら、`Time`を1.0、2.0、3.0とずらして並べます。

## 使い方

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Abilities }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# ボタンを押した人を、1秒おきに3回回復する
slow_heal_device := class(creative_device):
    @editable
    Button:button_device = button_device{}

    @editable
    HealAmount:float = 10.0

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Body := Agent.GetFortCharacter[].GetEntity[]):
            StartHeal(Body)

    StartHeal(Body:entity):void =
        Heals := for (Second := 1..3):
            fort_ability_heal_point:
                Time := Second * 1.0
                Amount := HealAmount
                Behavior := fort_heal_behavior.Health
        Ability := fort_template_ability{}
        set Ability.AbilityElements = Heals
        # 使った本人を対象にする
        set Ability.TargetQuery = option{fort_self_ability_target_query{}}
        Context := ability_context{}
        set Context.Instigator = option{Body}
        Used := Ability.Use(Body, Context)
        if (not Used?):
            Print("使えなかった")
```

`for`でできた配列は、そのまま`AbilityElements`に入れられます。すぐに全部回復させるだけなら、能力を使わずに`fort_character`の`Heal`を呼ぶ方が簡単です。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_heal_point<native><public> := class<concrete>(fort_ability_timeline_element_point):
    @editable_number(float) {MinValue := option {0.000000}}
    Amount<native><public>:float = external {}

    @editable {}
    Behavior<native><public>:fort_heal_behavior = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Amount` | `float` | 回復の量。0以上。 |
| `Behavior` | `fort_heal_behavior` | 体力とシールドのどちらを増やすか（[fort_heal_behavior](../fort_heal_behavior/README.md)）。 |

## 関連
- [fort_template_ability](../fort_template_ability/README.md)
