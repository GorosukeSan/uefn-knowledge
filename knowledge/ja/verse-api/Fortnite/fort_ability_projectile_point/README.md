# fort_ability_projectile_point

> 要約: 能力の決まった時刻に、飛ぶ弾を1つ撃つ要素です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
[projectile_template](../projectile_template/README.md)の弾は、シーンに置いただけでは飛びません。撃ち出す役がこの要素です。3つ並べて`Time`を0.0、0.1、0.2にすれば3連射になります。

```verse
Shot := fort_ability_projectile_point:
    Time := 0.2
    Projectile := fire_ball
    SpawnOffset := (/Verse.org/SpatialMath:)transform{Translation := vector3{Forward := 50.0}}
```

`Projectile`には値ではなく型を渡します。エディタで作った弾のプレハブのほか、Verseで書いた`projectile_template`の派生クラスも入れられます。速さや重力は弾の側の[fort_projectile_component](../fort_projectile_component/README.md)で決めます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
# Fires a projectile defined by a projectile_template.
fort_ability_projectile_point<native><public> := class<concrete>(fort_ability_timeline_element_point):
    @editable {}
    # Which projectile to spawn (class handle; defaults to the base template).
    Projectile<native><public>:concrete_subtype(projectile_template) = external {}

    @editable {}
    # Local offset from the spawn socket. Use to nudge the muzzle position/rotation.
    SpawnOffset<native><public>:(/Verse.org/SpatialMath:)transform = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Projectile` | `concrete_subtype(projectile_template)` | 撃つ弾の型。省くと素の`projectile_template`になります。 |
| `SpawnOffset` | `(/Verse.org/SpatialMath:)transform` | 撃ち出す位置と向きのずれ。体に当たるときに前へ出します。 |

## 関連
- [fort_template_ability](../fort_template_ability/README.md)
