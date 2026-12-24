# fort_ability_status_effect_point

> 要約: 燃焼などの状態異常を付ける要素の土台です。長さを決める`StatusEffectDuration`だけを持ちます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
実際に入れるのは派生クラスです。燃焼は[burn_point](../fort_ability_status_effect_burn_point/README.md)で、ほかに同じモジュールの`fort_ability_status_effect_slap_point`、`fort_ability_status_effect_icy_feet_point`、`fort_ability_status_effect_pepper_point`があります。公式の説明では、pepperは移動が速くなる効果です。

付けた状態を途中で消すには[removal_point](../fort_ability_status_effect_removal_point/README.md)を使います。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_status_effect_point<native><public> := class(fort_ability_timeline_element_point):
    @editable_number(float) {MinValue := option {0.000000}}
    var StatusEffectDuration<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `StatusEffectDuration` | `float` | 状態が続く秒数。 |

## 関連
- [fort_template_ability](../fort_template_ability/README.md)
