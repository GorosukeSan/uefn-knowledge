# navigation_path

> 要約: The path one `FindPath` call found. Its segments never change; each call returns a new instance.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Navigation`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# The path one `FindPath` call found. Its segments never change; each call returns a new instance.
navigation_path<public> := class<epic_internal>:
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CanReachDestination` | `CanReachDestination<public>:logic` | `true` when the path ends at `DestinationPosition`; `false` when it ends at the reachable point closest to it. |
| `Segments` | `Segments<public>:[]navigation_path_segment` | The path's segments, from `StartPosition` to `DestinationPosition`, or to the closest reachable point when the path is partial; each starts where the previous o |
| `StaleEvent` | `StaleEvent<public>:listenable(tuple()) = external {}` | Fires once, with no value, when the world along this path changes, for example when a wall is built across it. An `Await` or `Subscribe` that starts after it fi |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [IsStale](IsStale.md) | Succeeds if the world along this path changed after the path was found, so the path may be out of date and a new `FindPa |

## 実機での挙動
（未検証）
