# ability_effect
> 要約: 能力を1回使うたびに作られる、効果のentityです。[ability](../ability/README.md)の`Use`を呼ぶと、使った人などの子に入ります。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Abilities`

## 使いどころ
エフェクトの見た目や音など、効果が続いている間だけ要る物を子に入れておけば、このentityを外すだけでまとめて消えます。効果の処理は、付いている[ability_effect_component](../ability_effect_component/README.md)に書きます。

## 自作のcomponentに差し替える
はじめからデフォルトの`ability_effect_component`が付いています。そのまま自作の物を`AddComponents`しても付かず、処理は一度も呼ばれませんでした。`AbilityComponent := 自作`と書いて作っても同じです（v44.00）。

先にデフォルトの物を外してから付けます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

shield_effect_component := class<final_super>(ability_effect_component):
    OnBeginUse<override>()<transacts>:void =
        Print("効果が始まった")

MakeShieldEffect():ability_effect =
    Effect := ability_effect{}
    Effect.AbilityComponent.RemoveFromEntity()
    Effect.AddComponents(array{shield_effect_component{Entity := Effect}})
    Effect

shield_ability := class(ability(ability_context, ability_effect)):
    var NextEffect:?ability_effect = false

    # Use の前に、毎回呼ぶ
    Prepare():void =
        Shield := MakeShieldEffect()
        set NextEffect = option{Shield}

    MakeContext<override>()<transacts>:ability_context =
        ability_context{}

    MakeAbility<override>()<transacts>:ability_effect =
        if (Prepared := NextEffect?):
            Prepared
        else:
            ability_effect{}
```

`MakeAbility`は`<transacts>`なので、中から`RemoveFromEntity`を呼べません。例のように先に効果を用意しておき、`MakeAbility`ではそれを返します。

差し替えた後も、`AbilityComponent`は外した方を指しています。自作の物は`GetComponent[自作の型]`で取ってください（v44.00）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4130}
# Prefab to provide a central location for handling desired ability and gameplay logic.
ability_effect<native><public> := class<concrete>(entity):
    AbilityComponent<native><public>:ability_effect_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4130}`（v41.30 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AbilityComponent` | `ability_effect_component` | はじめから付いている効果のcomponent。 |

## 関連
- [能力の組み立て](../../../uefn/02_SceneGraphDesign/AbilityEffects.md)
