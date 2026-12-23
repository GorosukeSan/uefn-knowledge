# sight_detector_component

> 要約: エンティティが物を見られることを示すコンポーネント。視野の半角・範囲・近距離クリップ半径で視野を定義する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Marks an entity as something that can see.
# HalfAngle, Range, and NearClipRadius together define the sight cone, aligned along the entity's Forward axis.
sight_detector_component<native><public> := class<final_super>(component):
    @editable
    # Cone half-angle in radians. Clamped between `0.0` and `pi`.
    var HalfAngle<native><public>:float

    @editable
    # Cone length in centimeters.
    var Range<native><public>:float

    @editable
    # Additional radians beyond HalfAngle before an Active detection transitions to Inactive.
    var HysteresisAngle<native><public>:float = external {}

    @editable
    # Additional centimeters beyond Range before an Active detection transitions to Inactive.
    var HysteresisRange<native><public>:float = external {}

    @editable
    # Radius in centimeters around the sensor within which emitters are not perceived.
    var NearClipRadius<native><public>:float = external {}

    OnBeginSimulation<override>():void = external {}

    OnSimulate<override>()<suspends>:void = external {}

    OnEndSimulation<override>():void = external {}

    # Subscribes Receiver to sight events.
    # When a `sight_detection_event` from this detector passes Filter, it is sent down to Receiver.
    # Cancel the returned cancelable to unsubscribe.
    Subscribe<public>(Receiver:entity, Filter:sight_filter)<transacts>:cancelable = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `HalfAngle` `@editable` | `var HalfAngle<native><public>:float` | Cone half-angle in radians. Clamped between `0.0` and `pi`. |
| `Range` `@editable` | `var Range<native><public>:float` | Cone length in centimeters. |
| `HysteresisAngle` `@editable` | `var HysteresisAngle<native><public>:float = external {}` | Additional radians beyond HalfAngle before an Active detection transitions to Inactive. |
| `HysteresisRange` `@editable` | `var HysteresisRange<native><public>:float = external {}` | Additional centimeters beyond Range before an Active detection transitions to Inactive. |
| `NearClipRadius` `@editable` | `var NearClipRadius<native><public>:float = external {}` | Radius in centimeters around the sensor within which emitters are not perceived. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnSimulate](OnSimulate.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |
| [Subscribe](Subscribe.md) | Subscribes Receiver to sight events. When a `sight_detection_event` from this detector passes Filter, it is sent down to |

## 仕様
- 実機: 前方 500 の箱（sight emitter）で `[S:Active]`、真後ろへ動かすと `[S:Active,S:Inactive]`。視野の内外で `Active` / `Inactive` が出る。

## 注意点
- 実験的（`@experimental`）な機能。
