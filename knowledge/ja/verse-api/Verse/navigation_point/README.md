# navigation_point

> 要約: 経路の線分の端にある点です。`Position`から、ワールドでの位置をセンチメートルで読めます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Navigation`

## 使い方
[navigation_path_segment](../navigation_path_segment/README.md)の`Start`と`End`が、この型です。値は`Position`だけなので、`Segment.End.Position`のように、続けて書いて取り出します。

`FindPath`に渡した出発点は、そのまま最初の点の`Position`に出ました（v44.00）。床の高さに合わせてくれるわけではないので、足元の位置を渡しておくと、たどるときに高さの直しが要りません。

`@experimental`なので、公開する島では使えません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# A place where a path segment starts or ends.
navigation_point<public> := class<unique><castable><epic_internal>:
    @experimental
    @available {MinUploadedAtFNVersion := 4400}
    # The point's world position, in centimeters.
    Position<public>:(/Verse.org/SpatialMath:)vector3
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Position` | `vector3` | ワールドでの位置（センチメートル） |

## 関連
- [navigation_path](../navigation_path/README.md)
