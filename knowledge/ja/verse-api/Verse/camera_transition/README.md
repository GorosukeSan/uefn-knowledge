# camera_transition

> 要約: カメラ切り替えの遷移（Blend と Duration 秒）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Controls how a camera mode transitions to another.
camera_transition<native><public> := class<concrete>:
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Blend` `@editable` | `Blend<native><public>:camera_mode_blend = external {}` | Controls how the camera transition blends between the outgoing camera and incoming camera. |
| `Duration` `@editable` | `Duration<native><public>:float = external {}` | Sets the duration of the camera transition, in seconds. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `camera_transition{} の既定値と Blend・Duration を指定したとき` → `default=(blend=linear,duration=0.200000) set=(blend=smoothstep,duration=0.500000)`
