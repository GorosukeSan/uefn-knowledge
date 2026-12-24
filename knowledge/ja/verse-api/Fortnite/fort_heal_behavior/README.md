# fort_heal_behavior

> 要約: 能力の回復が、体力とシールドのどちらを増やすかを決める値です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
[fort_ability_heal_point](../fort_ability_heal_point/README.md)の`Behavior`に入れます。包帯のように体力だけなら`Health`、シールドポーションのような物なら`Shield`、どちらかに限らないなら`EffectiveHealth`です。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_heal_behavior<native><public> := enum<open>:
    EffectiveHealth
    Health
    Shield
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）
