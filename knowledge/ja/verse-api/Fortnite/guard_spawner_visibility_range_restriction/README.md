# guard_spawner_visibility_range_restriction

> 要約: ガードに見つかった後、遠くまで離れれば逃げ切れるかどうかを選ぶ値です。`guard_spawner_device`の`VisibilityRangeRestriction`に入れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 値の意味
`guard_spawner_device`の`VisibilityRange`（見える距離、cm）を、いつ使うかが変わります。

| 値 | ターゲットがいないとき | ターゲットがいるとき |
| --- | --- | --- |
| `OnlyWhenUnaware` | `VisibilityRange`まで見える | 距離の制限なしで見える |
| `Always` | `VisibilityRange`まで見える | `VisibilityRange`まで見える |

詳細パネルでは「視認射程の制限」（*Visibility Range Restriction*）で、デフォルトは`OnlyWhenUnaware`にあたる「敵に気付いていない時のみ」です。

## 使い方
一度見つかったら追われ続ける緊張感が欲しいならデフォルトのまま、隠れてやり過ごすステルスゲームなら`Always`にして、見える距離も短くします。

```verse
# 15m 離れれば見えなくなるガードにする。出す前に呼ぶ
SetUpStealthGuards(Spawner:guard_spawner_device):void =
    set Spawner.VisibilityRange = 1500.0
    set Spawner.VisibilityRangeRestriction = guard_spawner_visibility_range_restriction.Always
```

設定が効くのは次に出るガードからなので、もう出ているガードを変えたいときは、`Despawn`で消してから出し直します。

ここで決まるのは見える距離だけです。範囲の外にいても、音を聞かれると警戒されます。

ガードを出すサンプルの全体は、[guard_spawner_device](../guard_spawner_device/README.md)にあります。

## 宣言
```verse
# Used with `guard_spawner_device.VisibilityRangeRestriction` to define how the guard uses `guard_spawner_device.VisibilityRange`
guard_spawner_visibility_range_restriction<public> := enum<open>:
    # The NPC only uses its `VisibilityRange` when it does not have a target. Otherwise, the guard has an infinite range.
    OnlyWhenUnaware
    # The NPC uses its `VisibilityRange` both when it is unaware and when it has a target.
    Always
```

## 関連
- [guard_spawner_device](../guard_spawner_device/README.md)
- [guard_spawner_accuracy](../guard_spawner_accuracy/README.md)
