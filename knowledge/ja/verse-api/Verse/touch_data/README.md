# touch_data

> 要約: 接触の知覚データ。元の collision_hit をそのまま持つため、受け取る側は衝撃、接触位置、法線、相手の entity への参照、そのほかプラットフォームが公開する衝突の項目を取得できる。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Touch perception data. Carries the underlying collision_hit verbatim so consumers get impulse, contact location, normal, other-entity reference, and any other collision fields the platform exposes.
touch_data<public> := class<castable>:
    # The collision hit that produced this detection.
    Hit<public>:collision_hit
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Hit` | `Hit<public>:collision_hit` | この検知を発生させた collision hit。 |

## 宣言
```verse
# /Verse.org/Perception
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Touch perception data. Carries the underlying collision_hit verbatim so consumers get impulse, contact location, normal,
# other-entity reference, and any other collision fields the platform exposes.
touch_data<public> := class<castable>:
    Hit<public>:collision_hit
```

## フィールド
| フィールド | 内容 |
|---|---|
| `Hit` | [collision_hit](../collision_hit/README.md)。`SourceMeshHandle` = detector 側の mesh、`TargetMeshHandle` = 相手（emitter 側）の mesh、`ContactPoints` = 接触点 |

## 手に入る場所
- `touch_detection_event.TouchData`（状態が変わった瞬間の値）
- イベントの`Detector`で呼ぶ[GetCurrentTouchData](../touch_detector_handle/GetCurrentTouchData.md)（接触中の最新値）
