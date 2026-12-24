# fort_template_ability_effect

> 要約: [fort_template_ability](../fort_template_ability/README.md)を使うたびに作られる、効果のentityです。`Use`の戻り値として受け取ります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
途中で止めたり、終わりを待ったりするために持っておきます。自分で作る必要はありません。

```verse
Used := Ability.Use(Body, Context)
if (Effect := Used?):
    Sleep(2.0)
    # 2秒で切り上げる。もう終わっていれば失敗する
    if (Effect.AbilityComponent.Cancel[ability_ended{}]):
        Print("止めた")
```

`AbilityComponent`には[fort_template_ability_effect_component](../fort_template_ability_effect_component/README.md)が入っています。ほかの使い方は継承元の[ability_effect](../../UnrealEngine/ability_effect/README.md)と同じです。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
# Prefab to provide a central location for handling desired ability and gameplay logic.
fort_template_ability_effect<native><public> := class<concrete>(ability_effect):
    AbilityComponent<override>:ability_effect_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）
