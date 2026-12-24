# fort_template_ability

> 要約: 「何秒目に何が起きるか」を並べるだけで作れる能力です。加速、回復、パーティクル、弾の発射などを要素として組み合わせます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
[ability](../../UnrealEngine/ability/README.md)を継承して効果のentityを自分で書かなくても、時間つきの能力を作れます。5秒だけ足を速くする、0.3秒後に弾を撃つ、手からパーティクルを出し続ける、といった物に向いています。

`AbilityElements`に入れる要素は次のとおりです。

| したいこと | 一瞬だけ（point） | 一定の間（span） |
| --- | --- | --- |
| 体力の上限や速さを変える | [attribute_modifier_point](../fort_ability_attribute_modifier_point/README.md) | [attribute_modifier_span](../fort_ability_attribute_modifier_span/README.md) |
| ダメージ・回復 | [damage_point](../fort_ability_damage_point/README.md)、[heal_point](../fort_ability_heal_point/README.md) | |
| パーティクル | [particle_system_element_point](../fort_ability_particle_system_element_point/README.md) | [particle_system_element_span](../fort_ability_particle_system_element_span/README.md) |
| 音 | [sound_element_point](../fort_ability_sound_element_point/README.md) | [sound_element_span](../fort_ability_sound_element_span/README.md) |
| アニメーションを再生する | | [animation_element_span](../fort_ability_animation_element_span/README.md) |
| 弾を撃つ | [projectile_point](../fort_ability_projectile_point/README.md) | |
| 状態異常 | [burn_point](../fort_ability_status_effect_burn_point/README.md)、[removal_point](../fort_ability_status_effect_removal_point/README.md) | |
| 自分のコードを動かす | [fort_ability_point](../fort_ability_point/README.md) | [fort_ability_span](../fort_ability_span/README.md) |

## 使い方
ボタンを押すと5秒だけ足が速くなり、光の粒が付いてくるdeviceです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Abilities }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Abilities }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

speed_boost_device := class(creative_device):

    @editable
    Button:button_device = button_device{}

    @editable
    Particle:?particle_system = false

    @editable
    BoostSeconds:float = 5.0

    # 速さの倍率
    @editable
    SpeedScale:float = 1.5

    OnBegin<override>()<suspends>:void =
        Subscription := Button.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            Subscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if (Body := Agent.GetFortCharacter[].GetEntity[]):
            Boost(Body)

    Boost(Body:entity):void =
        Faster := fort_ability_attribute_modifier_span:
            AttributeModifiers := array:
                fort_attribute_modifier:
                    Attribute := fort_ability_attribute.Speed
                    Modifier := fort_ability_attribute_modifier.Multiply
                    Value := SpeedScale
            ApplyToInstigator := true
            BeginTime := 0.0
            EndTime := BoostSeconds
        Ability := fort_template_ability{}
        set Ability.AbilityElements = array{Faster}
        if (Asset := Particle?):
            Glow := fort_ability_particle_system_element_span:
                ParticleSystem := Asset
                ParticleAttachment := fort_ability_attach_socket.Chest
                BeginTime := 0.0
                EndTime := BoostSeconds
            set Ability.AbilityElements += array{Glow}
        # 誰が使ったか
        Context := ability_context{}
        set Context.Instigator = option{Body}
        Used := Ability.Use(Body, Context)
        if (not Used?):
            Print("使えなかった")
```

`Use`の相手には、playerではなくキャラクターのentityを渡します。playerのentityでもパーティクルは出ますが、`BeginUseEvent`が届きませんでした（v44.10）。

途中で止めるには、`Use`が返した効果から`Effect.AbilityComponent.Cancel[ability_ended{}]`を呼びます。`Cancel`は、呼び出しの中で終わりの処理まで済みます。

ダメージや回復のように「対象」に効く要素を入れるときは、`TargetQuery`も決めます。回復の例は[heal_point](../fort_ability_heal_point/README.md)、攻撃の例は[damage_point](../fort_ability_damage_point/README.md)にあります。

## 動きと注意点
`AbilityElements`が空だと、`CanUse`は成功するのに`Use`は`false`を返します（v44.00）。何も起きないときは、まず中身が入っているかを見てください。

`EndTime := Inf`の要素はすぐに終わります。出し続けたいときは`100000.0`のような長い時間を入れて、`Cancel`で止めます。

撃破されて復帰しても、新しい体には付き直しません。前の体が消える約6秒後に終わるので、復帰のたびに`Use`し直します（v44.10）。

アイテムに能力を付ける`AddItemAbility`には、この型を渡せません。持っている間だけ働かせたいときは、`item_component`の`ChangeEquippedEvent`で`Use`と`Cancel`を呼びます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_template_ability<native><public> := class(ability(ability_context, fort_template_ability_effect)):
    var ActiveEffects<override>:[]fort_template_ability_effect = external {}

    MakeContext<override>()<transacts>:ability_context = external {}

    MakeAbility<override>()<transacts>:fort_template_ability_effect = external {}

    @editable {}
    var InputTrigger<native><public>:?input_action(logic) = external {}

    @editable {}
    var TargetQuery<native><public>:?ability_target_query = external {}

    @editable {}
    var AbilityElements<native><public>:[](/Verse.org:)Timeline.timeline_element = external {}

    var SpecHandle<native><public>:fort_ability_spec_handle = external {}

    OnRep_SpecHandle<native><public>():void
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AbilityElements` | `[](/Verse.org:)Timeline.timeline_element` | 時間順に起きることの一覧。pointとspanを混ぜて入れられます。 |
| `TargetQuery` | `?ability_target_query` | 対象の選び方。[正面の1点](../fort_reticle_ability_target_query/README.md)や[扇形](../fort_wedge_ability_target_query/README.md)の型、使った本人なら`fort_self_ability_target_query{}`を入れます。 |
| `InputTrigger` | `?input_action(logic)` | 能力に結び付ける入力。空なら`Use`で使います。 |
| `ActiveEffects` | `[]fort_template_ability_effect` | 今働いている効果。0.5秒の能力では、使った直後に1つ、終わると0に戻りました（v44.00）。 |
| `SpecHandle` | `fort_ability_spec_handle` | 内部で使う値。触る必要はありません。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `MakeContext` | `Use`に渡す[ability_context](../../UnrealEngine/ability_context/README.md)を作ります。 |
| `MakeAbility` | 使うたびに[fort_template_ability_effect](../fort_template_ability_effect/README.md)を1つ作ります。`Use`が呼ぶので、自分では呼びません。 |
| `OnRep_SpecHandle` | 内部用です。呼びません。 |

## 関連
- [部位にパーティクルを付ける](../../../uefn/02_SceneGraphDesign/AbilityParticles.md)
- [能力の効果](../../../uefn/02_SceneGraphDesign/AbilityEffects.md)
