# fort_projectile_component

> 要約: 飛んでいく弾の速さ・重力・届く距離を決め、当たったことを教えてくれるcomponentです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
火の玉や投げた爆弾のように、目に見えて飛ぶ弾に使います。撃った瞬間に当たる銃は[fort_trace_weapon_component](../fort_trace_weapon_component/README.md)の方です。

弾は3つの組で動きます。弾のプレハブの元が[projectile_template](../projectile_template/README.md)、動きを決めるのがこのcomponent、撃ち出すのが能力の要素[fort_ability_projectile_point](../fort_ability_projectile_point/README.md)です。

## 使い方
弾のentityに付けて、当たった相手と撃った人を調べる例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

impact_report_component := class<final_super>(component):

    OnSimulate<override>()<suspends>:void =
        if (Projectile := Entity.GetComponent[fort_projectile_component]):
            Result := Projectile.OnImpactEvent.Await()
            if (Result.HitEntity?):
                Print("相手に当たった")
            else:
                Print("地形に当たった")
            if (Shooter := Projectile.GetInstigator[], Shooter = Result.HitEntity?):
                Print("自分に当たった")
```

## 動きと注意点
シーンに置くだけでは飛びません。0.5秒待っても位置は変わらず、4.5秒後も残っていました（v44.00）。撃つには能力の要素が必要です。

`GetInstigator[]`と`GetSource[]`は、能力から撃っていない弾では失敗します。例のように`if`の中で調べます。

最初の値は速さ600、届く距離80000、重力0、止まってから消えるまで5秒でした（v44.00）。山なりに落としたいときは`Gravity`を設定します。

`Set…`に負の値を渡すと、0にならずそのまま入りました（v44.00）。計算した値を渡すときは、自分で下限を決めてください。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Speed` | `float` | 飛ぶ速さ（cm/秒）。 |
| `Range` | `float` | 消えるまでに飛ぶ距離（cm）。 |
| `Gravity` | `float` | 落ちる強さ。0ならまっすぐ飛びます。 |
| `LifetimeAfterStop` | `float` | 止まってから消えるまでの秒数。 |
| `OnImpactEvent` | `listenable(projectile_impact_result)` | 何かに当たったときに[projectile_impact_result](../projectile_impact_result/README.md)が届きます。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetInstigator` | 撃った人のentityを返します。 |
| `GetSource` | 撃つ元になった武器や能力のentityを返します。 |
| `SetSpeed` | 速さを変えます。 |
| `SetRange` | 届く距離を変えます。 |
| `SetGravity` | 重力を変えます。 |
| `SetLifetimeAfterStop` | 止まってから消えるまでの秒数を変えます。 |
| `HandleCollision` | 当たったことにします。渡した結果がそのまま`OnImpactEvent`に1回届きました（v44.00）。 |
