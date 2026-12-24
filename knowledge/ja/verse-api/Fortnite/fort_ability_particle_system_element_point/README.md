# fort_ability_particle_system_element_point

> 要約: 能力の決まった時刻に、パーティクルを1回出す要素です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
着地の衝撃や発動の合図のような、出したらそれきりのパーティクルに使います。出し続けて途中で消したい物は、[particle_system_element_span](../fort_ability_particle_system_element_span/README.md)にします。ループする素材は、終わりを決められるspanの方が安心です。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_particle_system_element_point<native><public> := class(fort_ability_timeline_element_point):
    @editable {}
    ParticleSystem<native><public>:particle_system = external {}

    @editable {}
    var ParticleAttachment<native><public>:fort_ability_attach_socket = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ParticleSystem` | `particle_system` | 出すパーティクル。 |
| `ParticleAttachment` | `fort_ability_attach_socket` | 付ける部位（[fort_ability_attach_socket](../fort_ability_attach_socket/README.md)）。 |

## 関連
- [fort_template_ability](../fort_template_ability/README.md)
