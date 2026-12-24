# fort_ability_status_effect_burn_point

> 要約: 対象を燃やして、少しずつダメージを与える要素です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
火炎瓶や炎の剣の追加効果に使います。毎秒の量は`DamagePerSecond`、長さは継承元の`StatusEffectDuration`で決めるので、合計はおよそ2つの積になります。

```verse
Burn := fort_ability_status_effect_burn_point:
    Time := 0.0
    DamagePerSecond := 5.0
    StatusEffectDuration := 4.0
```

水に入ったら消す、のような仕掛けは[removal_point](../fort_ability_status_effect_removal_point/README.md)で作れます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_status_effect_burn_point<native><public> := class<final>(fort_ability_status_effect_point):
    @editable_number(float) {MinValue := option {0.000000}}
    var DamagePerSecond<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `DamagePerSecond` | `float` | 1秒あたりのダメージ。0以上。 |

## 関連
- [fort_template_ability](../fort_template_ability/README.md)
