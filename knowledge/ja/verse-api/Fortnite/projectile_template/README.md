# projectile_template

> 要約: スポーンできる発射物の基底の `entity`。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
# Base entity for a spawnable projectile.
projectile_template<native><public> := class<concrete>(entity):
    # Projectile component required to define the behavior of the projectile. Can be changed in derived entities.
    ProjectileComponent<native><public>:?fort_projectile_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ProjectileComponent` | `ProjectileComponent<native><public>:?fort_projectile_component = external {}` | Projectile component required to define the behavior of the projectile. Can be changed in derived entities. |
