# fort_ability_status_effect_removal_point

> 要約: 対象に付いている状態異常を、種類を選んで消す要素です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
解毒薬や消火の能力に使います。消したい種類の型を`StatusEffects`に並べます。燃焼だけ消すなら`array{fort_ability_status_effect_burn_point}`です。並べるのは型なので、`{}`は付けません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_status_effect_removal_point<native><public> := class<final>(fort_ability_timeline_element_point):
    @editable {}
    StatusEffects<native><public>:[]concrete_subtype(fort_ability_status_effect_point) = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `StatusEffects` | `[]concrete_subtype(fort_ability_status_effect_point)` | 消す状態異常の型の一覧。 |

## 関連
- [fort_template_ability](../fort_template_ability/README.md)
