# health_pool_entry
> 要約: 体力の1本分です。「体力」「シールド」「アーマー」などを1本ずつ作り、[health_component](../health_component/README.md)の`AddHealthPool`で足します。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 使い方
毒は素通りするシールドと、普通の体力を持つ敵です。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

shield_tag := class(health_pool_tag){}
body_tag := class(health_pool_tag){}
poison_tag := class(tag){}

shield_pool := class(health_pool_entry):
    # 毒ならこのプールを飛ばす
    CanProcessAdjustment<override>(Adjustment:health_adjustment_entry)<decides><reads>:void =
        PoisonTags := for (Category : Adjustment.Categories, Poison := poison_tag[Category]) { Poison }
        PoisonTags.Length = 0

# health_component と同じ entity に付ける
enemy_health_component := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if:
            Health := Entity.GetComponent[health_component]
            # シーンに入り直したときに、2回足さない
            not Health.GetHealthPool[body_tag]
        then:
            Health.AddHealthPool(shield_pool{Tag := shield_tag{}, CurrentValue := 50.0, MaxValue := 50.0})
            Health.AddHealthPool(health_pool_entry{Tag := body_tag{}, CurrentValue := 100.0, MaxValue := 100.0})
```

ダメージは足した順に受けます。`CanProcessAdjustment`が失敗したプールは飛ばされ、毒は次の体力へ直接届きます。完全に防ぐ「無敵」とは違うので、無敵にしたいなら0を返す[modifier](../health_adjustment_modifier/README.md)を使います。

## 動きと注意点
`Tag`は作った後に変えられません。`GetHealthPool[shield_tag]`で取り出すときの目印になるので、プールの種類ごとに別のクラスを用意します。

`CurrentValue`と`MaxValue`は`set`で直接変えられますが、その場合は`OnDamaged`や`OnDied`が届きません。最大値を増やすときなどにだけ使い、体力を減らすときは[damage_event](../damage_event/README.md)を送ります。

`CanProcessAdjustment`は、残りが0のプールでも成功します（v44.00）。「まだ残っているか」を調べる関数ではありません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A pool of health that can be damaged and/or healed.
# Pool identifier is the Tag: define one health_pool_tag subclass per pool type
# (e.g. shields_pool_tag := class(health_pool_tag)) - conditional matching and result entries
# reference pools by that tag. Pools carry their own modifier stacks, evaluated as the pool LAYER.
health_pool_entry<native><public> := class<concrete><unique>:
    @editable
    var CurrentValue<native><public>:float = external {}

    @editable
    var MaxValue<native><public>:float = external {}

    @editable
    # The pool's identity tag; fixed at setup (non-var) so identity cannot
    #  change while the pool is live.
    Tag<native><public>:health_pool_tag = external {}

    # Pool-layer damage modifier stack.
    var DamageModifiers<public>:health_adjustment_modifier_stack = external {}

    # Pool-layer healing modifier stack.
    var HealingModifiers<public>:health_adjustment_modifier_stack = external {}

    # Gates whether this pool processes an adjustment entry; the default
    #  processes everything - override for pool-specific rules (e.g. shields
    #  refuse Penetrating entries).
    CanProcessAdjustment<public>(Adjustment:health_adjustment_entry)<decides><reads>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CurrentValue` | `float` | 今の値。 |
| `MaxValue` | `float` | 最大値。 |
| `Tag` | `health_pool_tag` | 種類を見分けるタグ（[health_pool_tag](../health_pool_tag/README.md)の派生）。 |
| `DamageModifiers` | `health_adjustment_modifier_stack` | このプールだけに効く、ダメージの倍率。 |
| `HealingModifiers` | `health_adjustment_modifier_stack` | このプールだけに効く、回復の倍率。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `CanProcessAdjustment` | このプールが受けるなら成功する。失敗させると次のプールへ進む。オーバーライドして使う。 |

## 関連
- [体力の扱い](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)
