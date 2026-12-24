# ability
> 要約: 「発動できるか」「何を渡すか」「どんな効果を出すか」をまとめた、能力の設計図になる型です。効果そのものは別のentityが担当します。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Abilities`

## 使いどころ
回復し続ける、足が速くなる、といった「一定の時間続いて、途中で取り消せる」物を作るときに使います。押したら一度だけ回復する程度なら、普通の関数で十分です。

1つの能力は3つの型でできています。

- `ability`: 使えるかの条件と、作り方
- [ability_context](../ability_context/README.md): 誰が、誰に、という発動ごとのデータ
- [ability_effect](../ability_effect/README.md): 発動のたびに作られる、効果のentity

## 使い方
派生クラスで`MakeContext`と`MakeAbility`を書き、発動は`Use`で行います。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

aura_ability := class(ability(ability_context, ability_effect)):
    # 効果の中身を入れた prefab のクラス
    EffectPrefab:concrete_subtype(ability_effect)

    CanUse<override>(Parent:entity, InContext:ability_context)<decides><reads>:void =
        ActiveEffects.Length = 0

    MakeContext<override>()<transacts>:ability_context =
        ability_context{}

    MakeAbility<override>()<transacts>:ability_effect =
        EffectPrefab{}

# 能力を使う entity に付ける
aura_user_component := class<final_super>(component):
    Aura:aura_ability

    OnSimulate<override>()<suspends>:void =
        loop:
            # 終わった効果を片付ける
            Finished := Aura.EndUseEvent.Await()
            Finished.RemoveFromParent()

    Activate():void =
        NewContext := ability_context:
            Instigator := option{Entity}
            Targets := array{Entity}
        MaybeEffect := Aura.Use(Entity, NewContext)
        if (MaybeEffect?):
            Print("発動した")
        else:
            Print("今は使えない")
```

`Aura`は必ず入れるフィールドなので、componentはコードで作って足します。`EffectPrefab`には、[効果のcomponent](../ability_effect_component/README.md)を付けたプレハブの型を渡します。

```verse
User := aura_user_component{Entity := Body, Aura := aura_ability{EffectPrefab := my_aura_effect}}
Body.AddComponents(array{User})
User.Activate()
```

`Use`は、`MakeAbility`で作った効果のentityを1つ目の引数の子に入れて、`option`で返します。使えなかったときは`false`です。

終わった効果のentityは、自動では片付きません。例のように`EndUseEvent`を待って外します。

## 動きと注意点
### 重ねがけは自分で止める
何も書かないと、使っている間も`CanUse`は成功し、3回続けて`Use`すると効果が3つになりました（v44.00）。1つだけにしたいなら、`CanUse`をオーバーライドして条件を書きます。例では`ActiveEffects.Length = 0`としました。

効果のcomponentを自作の物に差し替えても、動いている間は`ActiveEffects`が1で、終わると0になりました（v44.00）。

### MakeContextとMakeAbility
どちらも発動の材料を作るだけの関数です。発動の記録や音などを入れず、作って返すことだけを書きます。発動したことを知りたいときは`BeginUseEvent`を使います。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4130}
# Lives in the scene graph and is the high level description of an ability.
# Knows if an ability can run, cooldowns, distance and targeting requirements etc...
ability<native><public>(context_type:subtype(ability_context), ability_effect_type:subtype(ability_effect)) := class<abstract>(has_icon):
    (/UnrealEngine.com/Abilities/ability:)Abilities_ability_Variance<private>(:context_type, :ability_effect_type, :context_type, :context_type):tuple(ability_effect_type, context_type, ability_effect_type) = external {}

    var (/UnrealEngine.com/Abilities/ability:)Abilities_ability_VarVariance<private>:?tuple(ability_effect_type) = external {}

    Use<native_callable><final><public>(AbilityEffectParent:entity, AbilityContext:context_type):?ability_effect_type = external {}

    CanUse<public>(AbilityEffectParent:entity, AbilityContext:context_type)<decides><reads>:void = external {}

    BeginUseEvent<native><public>:listenable(entity) = external {}

    EndUseEvent<native><public>:listenable(entity) = external {}

    MakeContext<public>()<transacts>:context_type

    MakeAbility<public>()<transacts>:ability_effect_type

    var<private> ActiveEffects<native><public>:[]ability_effect_type = external {}

    var Icon<override>:texture = external {}
```

- `@available {MinUploadedAtFNVersion := 4130}`（v41.30 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `BeginUseEvent` | `listenable(entity)` | 使い始めたときに、効果のentityと一緒に届く。 |
| `EndUseEvent` | `listenable(entity)` | 使い終わったときに、効果のentityと一緒に届く。 |
| `ActiveEffects` | `[]ability_effect_type` | 今動いている効果の一覧。 |
| `Icon` | `texture` | 能力の絵。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Use` | 能力を使う。できた効果を`option`で返す。 |
| `CanUse` | 使えるなら成功する。条件はオーバーライドして決める。 |
| `MakeContext` | 発動のデータを作って返す。派生クラスで書く。 |
| `MakeAbility` | 効果のentityを作って返す。派生クラスで書く。 |
| `Abilities_ability_Variance` | エンジンの内部用。呼べない。 |

## 関連
- [能力の組み立て（取り消しまで）](../../../uefn/02_SceneGraphDesign/AbilityEffects.md)
- [ability_effect_component](../ability_effect_component/README.md)
