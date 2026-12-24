# fort_projectile_component

> 要約: 発射物の挙動を定義する基底の `component`。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
# The base projectile component defining its behavior.
fort_projectile_component<native><public> := class<final_super>(component):
    # The entity that fired this projectile.
    GetInstigator<native><public>()<transacts><decides>:entity

    # The entity this projectile originated from (e.g. the weapon/launcher or ability effect).
    GetSource<native><public>()<transacts><decides>:entity

    @editable_number(float) {MinValue := option {0.000000}}
    # Speed the projectile travels (cm/s).
    var<private> Speed<native><public>:float = external {}

    SetSpeed<native><public>(Val:float):void

    @editable_number(float) {MinValue := option {0.000000}}
    # Distance before the projectile is cleared from the scene (cm).
    var<private> Range<native><public>:float = external {}

    SetRange<native><public>(Val:float):void

    @editable_number(float) {}
    # Fall rate (cm/s^2). 0 = no gravity.
    var<private> Gravity<native><public>:float = external {}

    SetGravity<native><public>(Val:float):void

    @editable_number(float) {MinValue := option {0.000000}}
    # How long (seconds) the projectile stays in the world after it stops before it despawns.
    var<private> LifetimeAfterStop<native><public>:float = external {}

    SetLifetimeAfterStop<native><public>(Val:float):void

    # Method to tell the component a collision happened
    HandleCollision<native><public>(Result:projectile_impact_result):void

    # Event that is signaled upon impact
    OnImpactEvent<native><final><public>:listenable(projectile_impact_result) = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Speed` `@editable` | `var<private> Speed<native><public>:float = external {}` | projectileが飛ぶ速さ（cm/s）。 |
| `Range` `@editable` | `var<private> Range<native><public>:float = external {}` | projectileがシーンから消されるまでに進む距離（cm）。 |
| `Gravity` `@editable` | `var<private> Gravity<native><public>:float = external {}` | 落下の加速度（cm/s^2）。0なら重力なし。 |
| `LifetimeAfterStop` `@editable` | `var<private> LifetimeAfterStop<native><public>:float = external {}` | projectileが止まってから、消えるまでワールドに残る時間（秒）。 |
| `OnImpactEvent` | `OnImpactEvent<native><final><public>:listenable(projectile_impact_result) = external {}` | 着弾したときに通知するイベント。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetInstigator](GetInstigator.md) | このプロジェクタイルを発射した`entity`を返す。失敗することがある（`<decides>`）。 |
| [GetSource](GetSource.md) | このプロジェクタイルの発生元（武器・ランチャー・アビリティ効果など）の`entity`を返す。失敗することがある（`<decides>`）。 |
| [SetSpeed](SetSpeed.md) |  |
| [SetRange](SetRange.md) |  |
| [SetGravity](SetGravity.md) |  |
| [SetLifetimeAfterStop](SetLifetimeAfterStop.md) |  |
| [HandleCollision](HandleCollision.md) | 衝突が起きたことを`projectile_impact_result`でコンポーネントに伝える。 |
