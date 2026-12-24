# CollisionProfiles（モジュール直下の関数・値）

> 要約: よく使う当たり判定の設定を、そのまま使える形で8つ用意したモジュールです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/CollisionProfiles`

## 使い方
名前は「自分の種類」と「当たり方」の組み合わせです。動かない物なら`Stationary`、動く物なら`Dynamic`で始まる方から選び、止めるなら`BlockAll`、重なりだけ見るなら`OverlapAll`、関わらないなら`IgnoreAll`にします。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }

# ぶつからず、重なりだけを見る球
MakeSensorSphere(RadiusCentimeters:float):collision_sphere =
    collision_sphere{Radius := RadiusCentimeters, CollisionProfile := CollisionProfiles.DynamicOverlapAll}
```

1つの相手だけ扱いを変えたい場合は、[collision_profile](../collision_profile/README.md)を自分で作ります。ただし、`FindSweepHits`や`FindOverlapHits`に渡す形では、設定を変えても当たる相手は絞れませんでした（v44.10、v44.00）。相手は、結果を受け取ってから条件で選びます（[レイキャストを飛ばす](../../../uefn/02_SceneGraphDesign/Raycast.md)）。

## 値
| 名前 | 型 | 説明 |
| --- | --- | --- |
| `StationaryIgnoreAll` | `collision_profile` | 動かない物。すべて無視する |
| `StationaryOverlapAll` | `collision_profile` | 動かない物。重なりだけ検出する |
| `StationaryBlockAll` | `collision_profile` | 動かない物。すべてとぶつかる。形のデフォルト |
| `DynamicIgnoreAll` | `collision_profile` | 動く物。すべて無視する |
| `DynamicOverlapAll` | `collision_profile` | 動く物。重なりだけ検出する |
| `DynamicBlockAll` | `collision_profile` | 動く物。すべてとぶつかる |
| `StationaryBlockVisible` | `collision_profile` | 動かない物。`visibility`以外とぶつかる。見えない壁やガラス向け |
| `VisibilityOverlapAll` | `collision_profile` | 見えるかどうかを調べる用途。重なりだけ検出する |

## 関連
- [CollisionChannels](../CollisionChannels/README.md)
- [collision_sphere](../collision_sphere/README.md)
