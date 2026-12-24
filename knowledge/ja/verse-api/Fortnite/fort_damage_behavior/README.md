# fort_damage_behavior

> 要約: 能力のダメージが、体力とシールドのどちらを減らすかを決める値です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
[fort_ability_damage_point](../fort_ability_damage_point/README.md)の`Behavior`に入れます。体力とシールドを分けずに与えるなら`EffectiveDamage`、体力だけなら`Health`、シールドだけなら`Shield`です。シールドを割る専用の武器や、シールドを無視する毒を作るときに後の2つを使い分けます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_damage_behavior<native><public> := enum<open>:
    EffectiveDamage
    Health
    Shield
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）
