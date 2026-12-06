# CollisionProfiles（モジュール直下の関数・値）

> 要約: よく使う collision_profile の定数（Stationary / Dynamic × IgnoreAll / OverlapAll / BlockAll など）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/CollisionProfiles`

## 値
| 名前 | 宣言 | digest の説明 |
| --- | --- | --- |
| `StationaryIgnoreAll` | `StationaryIgnoreAll<public>:collision_profile = external {}` | Stationary collision channel, Ignore all channels |
| `StationaryOverlapAll` | `StationaryOverlapAll<public>:collision_profile = external {}` | Stationary collision channel, Overlap all channels |
| `StationaryBlockAll` | `StationaryBlockAll<public>:collision_profile = external {}` | Stationary collision channel, Block all channels |
| `DynamicIgnoreAll` | `DynamicIgnoreAll<public>:collision_profile = external {}` | Dynamic collision channel, Ignore all channels |
| `DynamicOverlapAll` | `DynamicOverlapAll<public>:collision_profile = external {}` | Dynamic collision channel, Overlap all channels |
| `DynamicBlockAll` | `DynamicBlockAll<public>:collision_profile = external {}` | Dynamic collision channel, Block all channels |
| `StationaryBlockVisible` | `StationaryBlockVisible<public>:collision_profile = external {}` | Stationary collision channel, Block all channels except visibility (used for e.g., invisible wall, glass) |
| `VisibilityOverlapAll` | `VisibilityOverlapAll<public>:collision_profile = external {}` | Visibility collision channel, Overlap all channel (used for e.g., visibility testing) |

## 関数

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `各プロファイルの自分のチャンネルと、各プロファイルの Channel を相手にしたときの反応（I/O/B、並びは表の行と同じ順）` → `StationaryIgnoreAll[stationary]=IIIIIIII StationaryOverlapAll[stationary]=OOOOOOOO StationaryBlockAll[stationary]=BBBBBBBB DynamicIgnoreAll[dynamic]=IIIIIIII DynamicOverlapAll[dynamic]=OOOOOOOO DynamicBlockAll[dynamic]=BBBBBBBB StationaryBlockVisible[stationary]=BBBBBBBI VisibilityOverlapAll[visibility]=OOOOOOOO `
