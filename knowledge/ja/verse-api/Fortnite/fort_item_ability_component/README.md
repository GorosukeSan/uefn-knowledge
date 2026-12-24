# fort_item_ability_component
> 要約: 手に持つアイテムに、能力（[ability](../../UnrealEngine/ability/README.md)）を持たせるcomponentです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
「振ると斬る」「持っている間は足が速い」のような能力を、キャラクターではなくアイテムの側に付けたいときに使います。アイテムの能力は`AddItemAbility`、装備に合わせた能力は`AddItemEquippedAbility`で足します。

標準の`held_item_template`・`pistol_template`・アサルトライフルには付いていません（v44.00）。使いたいアイテムのentityに、自分で付けます。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Abilities }
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# アイテムを作った直後に1回だけ呼ぶ
GiveSkill(Item:entity, Skill:ability(ability_context, ability_effect)):void =
    Abilities := fort_item_ability_component{Entity := Item}
    Abilities.AddItemAbility(Skill)
    Item.AddComponents(array{Abilities})
```

渡せるのは、[ability](../../UnrealEngine/ability/README.md)を`ability(ability_context, ability_effect)`の形で直接継承したクラスです（[能力の効果](../../../uefn/02_SceneGraphDesign/AbilityEffects.md)）。[fort_template_ability](../fort_template_ability/README.md)は型が合わず、コンパイルエラーになります（V3509）。

### 持っている間だけ働かせる
自作の能力を`AddItemAbility`で渡しても、装備しただけでは始まりませんでした（v44.10）。持っている間だけ働かせるなら、このcomponentを使わずに、装備の変化に合わせて`fort_template_ability`の`Use`と`Cancel`を呼ぶ方が簡単です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Abilities }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Abilities }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 手に持っている間だけ足が速くなる（item_component と同じ entity に付ける）
swift_item_component<public> := class<final_super>(component):
    # 速さの倍率
    @editable
    SpeedScale:float = 1.5

    var Active:?fort_template_ability_effect = false
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Item := Entity.GetComponent[item_component]):
            set Subscriptions = array{Item.ChangeEquippedEvent.Subscribe(OnEquippedChanged)}
            if (Item.IsEquipped[]):
                Start()

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        Stop()
        (super:)OnEndSimulation()

    OnEquippedChanged(Change:change_equipped_result):void =
        Stop()
        if (Change.IsItemEquipped?):
            Start()

    Start():void =
        for:
            Owner : Entity.FindAncestorEntities(agent)
            Body := Owner.GetFortCharacter[].GetEntity[]
        do:
            Faster := fort_ability_attribute_modifier_span:
                AttributeModifiers := array:
                    fort_attribute_modifier:
                        Attribute := fort_ability_attribute.Speed
                        Modifier := fort_ability_attribute_modifier.Multiply
                        Value := SpeedScale
                ApplyToInstigator := true
                BeginTime := 0.0
                EndTime := 100000.0
            Ability := fort_template_ability{}
            set Ability.AbilityElements = array{Faster}
            Context := ability_context{}
            set Context.Instigator = option{Body}
            set Active = Ability.Use(Body, Context)

    Stop():void =
        if (Effect := Active?):
            if (Effect.AbilityComponent.Cancel[ability_ended{}]) {}
            # 終わった効果のentityを片付ける
            Effect.RemoveFromParent()
        set Active = false
```

アイテムのプレハブに付けておくのが簡単です。Verseだけで作るアイテムなら、渡す前に`Item.AddComponents(array{swift_item_component{Entity := Item}})`で足します。しまう、捨てる、別の人に渡す、のどれでも`ChangeEquippedEvent`が届くので、速さはそこで元に戻ります。

## 動きと注意点
- 同じ能力を2回足すと、一覧には2つ入ります（v44.00）。拾い直すたびに足す作りにすると増えていくので、足すのはアイテムを作ったときの1回だけにします。
- 今装備されているかは`Equipped`で分かります。装備すると`true`、外すと`false`になりました（v44.00）。
- 足した能力を取り除く関数は、v44.10のdigestにはありません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_item_ability_component<native><public> := class<final><final_super>(component):
    @editable {}
    var<private> ItemAbilities<native><public>:[]?ability(ability_context, ability_effect) = external {}

    AddItemAbility<native><public>(InAbility:ability(ability_context, ability_effect))<transacts>:void

    @editable {}
    var<private> ItemEquippedAbilities<native><public>:[]?ability(ability_context, ability_effect) = external {}

    AddItemEquippedAbility<native><public>(InAbility:ability(ability_context, ability_effect))<transacts>:void

    var<private> ComponentData<native><public>:fort_item_ability_component_data = external {}

    var<private> Equipped<native><public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ItemAbilities` | `[]?ability(ability_context, ability_effect)` | アイテムの能力の一覧。 |
| `ItemEquippedAbilities` | `[]?ability(ability_context, ability_effect)` | 装備したときの能力の一覧。 |
| `ComponentData` | `fort_item_ability_component_data` | componentの内部のデータ。 |
| `Equipped` | `logic` | 装備されていれば`true`。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddItemAbility` | アイテムの能力を足す。 |
| `AddItemEquippedAbility` | 装備したときの能力を足す。 |
