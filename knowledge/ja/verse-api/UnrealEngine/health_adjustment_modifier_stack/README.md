# health_adjustment_modifier_stack
> 要約: [health_adjustment_modifier](../health_adjustment_modifier/README.md)を順番に積んでおく入れ物です。`health_component`やプールの`DamageModifiers`が、この型です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 使いどころ
自分で作ることは少なく、はじめから用意されている`DamageModifiers`や`HealingModifiers`に`AddModifier`で足します。返ってくる`cancelable`を取っておき、効果が切れたら`Cancel`します。

足した順に、前の結果を受け取って計算します。2倍と3倍を積むと、10が60になり、2倍の方を`Cancel`すると30になりました（v44.00）。

固定の量を引く物と倍率を混ぜるときは、順番で結果が変わります。40に「半分」→「5引く」なら15、逆なら17.5です。位置は指定できないので、装備を替えるたびに足し直すなら、いつも同じ順で足すようにします。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# An ordered stack of health adjustment modifiers.
# Itself a modifier, so stacks nest; the Pre/PostEvaluate broadcasts forward evaluation state down the chain.
health_adjustment_modifier_stack<public> := class(modifier_stack(health_adjustment_entry)):
    AddModifier<override>(Modifier:modifier(health_adjustment_entry))<transacts>:cancelable = external {}

    PreEvaluate<public>(InContext:?health_adjustment_context, InTarget:?entity, InPool:?health_pool_entry)<transacts>:void = external {}

    PostEvaluate<public>()<transacts>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddModifier` | 最後に積む。返り値の`Cancel`で外せる。 |
| `PreEvaluate` | 計算の前に、積んだ全部へ誰が・誰に・どのプールかを渡す。 |
| `PostEvaluate` | 計算の後に、渡した値を全部から消す。 |

## 関連
- [modifier](../../Verse/modifier/README.md)
