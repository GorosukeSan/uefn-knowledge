# health_adjustment_modifier
> 要約: ダメージや回復の量を、体力に届く前に書き換える部品です。軽減、弱点、会心などを、攻撃する側のコードに手を入れずに足せます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 使い方
派生クラスで`Evaluate`をオーバーライドし、書き換えた[entry](../health_adjustment_entry/README.md)を返します。炎のダメージだけを半分にする例です。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

fire_damage_tag := class(tag){}

fire_guard_modifier := class(health_adjustment_modifier):
    Scale:float = 0.5

    Evaluate<override>(InValue:health_adjustment_entry)<reads>:health_adjustment_entry =
        if (InValue.HealthDelta > 0.0, IsFire[InValue]):
            health_adjustment_entry:
                HealthDelta := InValue.HealthDelta * Scale
                Categories := InValue.Categories
        else:
            InValue

    IsFire(InValue:health_adjustment_entry)<reads><decides>:void =
        FireTags := for (Category : InValue.Categories, FireTag := fire_damage_tag[Category]) { FireTag }
        FireTags.Length > 0

# health_component と同じ entity に付ける
fire_armor_component := class<final_super>(component):
    var ArmorHandle:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Health := Entity.GetComponent[health_component]):
            set ArmorHandle = option{Health.DamageModifiers.AddModifier(fire_guard_modifier{})}

    OnEndSimulation<override>():void =
        if (Handle := ArmorHandle?):
            Handle.Cancel()
        set ArmorHandle = false
        (super:)OnEndSimulation()
```

外す手段は、`AddModifier`が返す`cancelable`だけです。必ず変数に取っておき、装備を外したときや効果が切れたときに`Cancel`します。

## 動きと注意点
### どこに付けるか
付ける場所は3つあり、結果は掛け合わされます。

| 付ける場所 | 向いている物 |
| --- | --- |
| イベントの`Modifiers` | 会心など、その1回だけの倍率 |
| プールの`DamageModifiers` | 「シールドにだけ2倍」のような、その層だけの相性 |
| `health_component`の`DamageModifiers` | 防御力や無敵など、体全体への効果 |

どこか1つでも0を返すと、そのダメージは無効になり、次のプールにも進みません。

### 誰が攻撃したかで変える
`Evaluate`の中では、`Context`・`Target`・`Pool`が読めます。例えば`Context?.Instigator?`が攻撃した側です。値が入っているのは計算の間だけで、前後は`false`です（v44.00）。ほかの関数から読もうとしないでください。

### 作り直すときはCategoriesも写す
`health_adjustment_entry`を新しく作って返すので、`Categories`を書き忘れると、後に続くmodifierが種類を見分けられなくなります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Modifiers evaluate individual adjustment entries: real entry in, modified entry out
# (health_adjustment_entry is <reads>-constructible, so a <reads> body can build the modified entry).
# Evaluation state (Context/Target/Pool) is delivered through vars at the time of adjustment evaluation.
health_adjustment_modifier<public> := class(modifier(health_adjustment_entry)):
    var Context<protected>:?health_adjustment_context = external {}

    var Target<protected>:?entity = external {}

    var Pool<protected>:?health_pool_entry = external {}

    PreEvaluate<public>(InContext:?health_adjustment_context, InTarget:?entity, InPool:?health_pool_entry)<transacts>:void = external {}

    PostEvaluate<public>()<transacts>:void = external {}

    Evaluate<override>(InValue:health_adjustment_entry)<reads>:health_adjustment_entry = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Context` | `?health_adjustment_context` | 誰によるものか。計算の間だけ入る。 |
| `Target` | `?entity` | 受けるentity。計算の間だけ入る。 |
| `Pool` | `?health_pool_entry` | 今計算しているプール。計算の間だけ入る。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Evaluate` | 量を受け取り、書き換えた物を返す。元のままならそのまま返る。オーバーライドして使う。 |
| `PreEvaluate` | 計算の前に呼ばれ、3つのフィールドに値を入れる。 |
| `PostEvaluate` | 計算の後に呼ばれ、3つのフィールドを空に戻す。 |

## 関連
- [体力の扱い](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)
- [health_adjustment_modifier_stack](../health_adjustment_modifier_stack/README.md)
