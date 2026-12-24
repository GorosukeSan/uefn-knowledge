# fort_target_query_affiliation

> 要約: 能力の対象にする相手を、味方・中立・敵で選ぶ値です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
[正面の照準](../fort_reticle_ability_target_query/README.md)と[扇形](../fort_wedge_ability_target_query/README.md)の`Targets`に入れます。回復なら`Friendly`、攻撃なら`Hostile`です。配列なので、複数を並べられます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_target_query_affiliation<native><public> := enum<open>:
    Friendly
    Neutral
    Hostile
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）
