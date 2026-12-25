# spawn_prop_result

> 要約: [SpawnProp](../Devices/SpawnProp.md)で小道具を出せたかどうかと、出せなかった理由です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使い方
`SpawnProp`が返すタプルの2つ目に入っています。次の例は、上限に達したときだけ、いちばん古い小道具を消して出し直します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/SpatialMath }

prop_pool := class:
    Asset:creative_prop_asset
    var Props:[]creative_prop = array{}

    Spawn(Position:vector3, Rotation:rotation):void =
        Result := SpawnProp(Asset, Position, Rotation)
        if (Prop := Result(0)?):
            set Props += array{Prop}
        else if:
            Result(1) = spawn_prop_result.TooManyProps
            Oldest := Props[0]
            Rest := Props.RemoveElement[0]
        then:
            Oldest.Dispose()
            set Props = Rest
            Spawn(Position, Rotation)
```

上限は、1つのデバイスから100個、島全体で200個です。使い終わった小道具を`Dispose()`で消していけば、数は戻ります。

## 動きと注意点
島から遠く離れた位置を渡しても、`Ok`が返りました（v44.00）。見える所に出たかどうかは、渡す位置のほうで確かめます。

## 宣言
```verse
# Results for `SpawnProp`.
spawn_prop_result<native><public> := enum:
    # Success.
    Ok
    # An unknown error occurred. If this happens frequently, contact Epic support.
    UnknownError
    # The spawn point contains NaN or Inf.
    InvalidSpawnPoint
    # The spawn point is outside the island's boundaries.
    SpawnPointOutOfBounds
    # The asset is not a valid `creative_prop`.
    InvalidAsset
    # More props have been spawned than are permitted by the island's rules (currently 100 per script device and 200 total per island).
    TooManyProps
```

## 値
| 値 | 意味 |
| --- | --- |
| `Ok` | 出せた |
| `TooManyProps` | 上限に達している |
| `SpawnPointOutOfBounds` | 島の範囲の外 |
| `InvalidSpawnPoint` | 位置に数として正しくない値（`NaN`や`Inf`）が入っている |
| `InvalidAsset` | 小道具のアセットではない |
| `UnknownError` | 原因が分からないエラー |

## 関連
- [creative_prop](../creative_prop/README.md)
- [Devices.SpawnProp](../Devices/SpawnProp.md)
