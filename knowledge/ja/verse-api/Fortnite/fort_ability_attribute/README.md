# fort_ability_attribute

> 要約: 能力で変えられる値の種類です。[fort_attribute_modifier](../fort_attribute_modifier/README.md)の`Attribute`に入れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
| 値 | 変わる物 |
| --- | --- |
| `MaxHealth` | 体力の上限 |
| `MaxShields` | シールドの上限 |
| `Speed` | 移動の速さ |
| `Gravity` | 重力 |

攻撃力やジャンプの高さはありません（v44.10時点）。`<open>`の列挙型で後から増えることがあるため、`case`には`_`の行も書いておきます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_attribute<native><public> := enum<open>:
    MaxHealth
    MaxShields
    Speed
    Gravity
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）
