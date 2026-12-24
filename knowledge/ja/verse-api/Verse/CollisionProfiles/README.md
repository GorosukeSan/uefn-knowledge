# CollisionProfiles（モジュール直下の関数・値）

> 要約: よく使う collision_profile の定数（Stationary / Dynamic × IgnoreAll / OverlapAll / BlockAll など）。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/CollisionProfiles`

## 値
| 名前 | 宣言 | digest の説明 |
| --- | --- | --- |
| `StationaryIgnoreAll` | `StationaryIgnoreAll<public>:collision_profile = external {}` | Stationary の衝突チャンネル。全チャンネルを Ignore する。 |
| `StationaryOverlapAll` | `StationaryOverlapAll<public>:collision_profile = external {}` | Stationary の衝突チャンネル。全チャンネルに Overlap する。 |
| `StationaryBlockAll` | `StationaryBlockAll<public>:collision_profile = external {}` | Stationary の衝突チャンネル。全チャンネルを Block する。 |
| `DynamicIgnoreAll` | `DynamicIgnoreAll<public>:collision_profile = external {}` | Dynamic の衝突チャンネル。全チャンネルを Ignore する。 |
| `DynamicOverlapAll` | `DynamicOverlapAll<public>:collision_profile = external {}` | Dynamic の衝突チャンネル。全チャンネルに Overlap する。 |
| `DynamicBlockAll` | `DynamicBlockAll<public>:collision_profile = external {}` | Dynamic の衝突チャンネル。全チャンネルを Block する。 |
| `StationaryBlockVisible` | `StationaryBlockVisible<public>:collision_profile = external {}` | Stationary の衝突チャンネル。visibility 以外の全チャンネルを Block する（見えない壁やガラスなどに使う）。 |
| `VisibilityOverlapAll` | `VisibilityOverlapAll<public>:collision_profile = external {}` | Visibility の衝突チャンネル。全チャンネルに Overlap する（可視判定などに使う）。 |

## 実機での挙動
- v44.00: `各プロファイルの自分のチャンネルと、各プロファイルの Channel を相手にしたときの反応（I/O/B、並びは表の行と同じ順）` → `StationaryIgnoreAll[stationary]=IIIIIIII StationaryOverlapAll[stationary]=OOOOOOOO StationaryBlockAll[stationary]=BBBBBBBB DynamicIgnoreAll[dynamic]=IIIIIIII DynamicOverlapAll[dynamic]=OOOOOOOO DynamicBlockAll[dynamic]=BBBBBBBB StationaryBlockVisible[stationary]=BBBBBBBI VisibilityOverlapAll[visibility]=OOOOOOOO `

## 仕様
- UEFN 実機の記録: 8 つを自分のチャンネルで見ると、`StationaryIgnoreAll` / `DynamicIgnoreAll` は 8 チャンネルすべて `I`、`...OverlapAll` はすべて `O`、`...BlockAll` はすべて `B`。`StationaryBlockVisible` は `BBBBBBBI`（最後の visibility だけ Ignore）、`VisibilityOverlapAll` はすべて `O`。上の表と一致。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 当たり判定を Overlap だけに切り替える
MakeTrigger(S:collision_sphere)<transacts>:void =
    set S.CollisionProfile = CollisionProfiles.DynamicOverlapAll
```

## 関連
- [CollisionChannels](../CollisionChannels/README.md)
