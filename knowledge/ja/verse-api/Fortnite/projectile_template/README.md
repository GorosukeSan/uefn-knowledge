# projectile_template

> 要約: 飛ばす弾のプレハブの元になるentityです。[fort_projectile_component](../fort_projectile_component/README.md)が最初から付いています。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
エディタでこれを元にプレハブを作り、見た目のメッシュやパーティクルを足します。それを能力の[fort_ability_projectile_point](../fort_ability_projectile_point/README.md)の`Projectile`に指定すると、弾として撃てます。

Verseだけで`fire_ball := class<concrete>(projectile_template){}`と書いた派生クラスも渡せます。シーンに置いただけでは飛びません。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ProjectileComponent` | `?fort_projectile_component` | 弾の動きを決めるcomponent。`?`で取り出します。 |
