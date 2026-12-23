# health_pool_entry

> 要約: ダメージ・回復を受ける体力のプール。識別子は `Tag` で、ダメージ用・回復用のモディファイアを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CurrentValue` `@editable` | `var CurrentValue<native><public>:float = external {}` |  |
| `MaxValue` `@editable` | `var MaxValue<native><public>:float = external {}` |  |
| `Tag` `@editable` | `Tag<native><public>:health_pool_tag = external {}` | The pool's identity tag; fixed at setup (non-var) so identity cannot change while the pool is live. |
| `DamageModifiers` | `var DamageModifiers<public>:health_adjustment_modifier_stack = external {}` | Pool-layer damage modifier stack. |
| `HealingModifiers` | `var HealingModifiers<public>:health_adjustment_modifier_stack = external {}` | Pool-layer healing modifier stack. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [CanProcessAdjustment](CanProcessAdjustment.md) | Gates whether this pool processes an adjustment entry; the default processes everything - override for pool-specific rul |

## 注意点
- 実験的（`@experimental`）な機能。
