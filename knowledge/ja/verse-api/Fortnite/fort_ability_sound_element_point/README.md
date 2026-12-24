# fort_ability_sound_element_point

> 要約: 能力の決まった時刻に、音を鳴らす要素です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
発動音や命中音のような短い音に使います。`Time`をダメージやパーティクルの要素と同じにしておけば、音と見た目がそろいます。能力が終わったら止めたい音は[sound_element_span](../fort_ability_sound_element_span/README.md)にします。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_sound_element_point<native><public> := class(fort_ability_timeline_element_point):
    @editable {}
    Sound<native><public>:sound_wave = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Sound` | `sound_wave` | 鳴らす音。 |

## 関連
- [fort_template_ability](../fort_template_ability/README.md)
