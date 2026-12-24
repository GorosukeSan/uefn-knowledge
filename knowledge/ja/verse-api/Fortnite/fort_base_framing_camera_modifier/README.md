# fort_base_framing_camera_modifier

> 要約: 動く相手を画面の決まった位置に収め続けるモディファイアの、共通の設定です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
この型は`abstract`なので、積むのは次のどちらかです。

| 収め方 | モディファイア |
| --- | --- |
| カメラの場所はそのままで、首を振る | [fort_panning_framing_camera_modifier](../fort_panning_framing_camera_modifier/README.md) |
| 向きはそのままで、横や縦に動く | [fort_dolly_framing_camera_modifier](../fort_dolly_framing_camera_modifier/README.md) |

## 使い方
誰を収めるかは`TargetEntities`に、`entity`と重みの組で入れます。1人なら重みは`1.0`で構いません。何人か入れると、重みに応じた所が中心になるので、ボスを`2.0`、プレイヤーを`1.0`のようにすれば、ボス寄りの構図になります。

```verse
# 写している間に相手を替えることもできる
set Framing.TargetEntities = map{BossEntity => 2.0, PlayerEntity => 1.0}
```

### 画面の三つの範囲
相手が画面のどこにいるかで、カメラの動きが変わります。

- **デッドゾーン**（理想の位置の周り）: 相手が動いてもカメラは動きません。小さくすると、いつも真ん中に捉えようとして細かく動きます。
- **その外側**: 理想の位置へ、`ReframeDampingFactor`の速さで戻します。
- **ソフトゾーンの外**（画面の端）: 相手が出てしまわないように、すぐに引き戻します。

大きさは画面に対する割合で、`0.2`なら20%です。落ち着いた画にしたいならデッドゾーンを広げ、速い相手を逃したくないなら`ReframeDampingFactor`を上げます。先回りして写したいときは、`TargetMovementAnticipationTimeSeconds`に何秒先を見込むかを入れます。

## 動きと注意点
- 何も書かなければ、相手は画面の中央（`0.5`、`0.5`）、デッドゾーンは上下左右とも`0.2`、ソフトゾーンは画面の端から`0.05`、`ReframeDampingFactor`は`10.0`です。デッドゾーンを出入りしたときの加速と減速には1秒ずつかけ、先回りはしません（v44.00）。
- `ShouldInitializeWithIdealFraming`が`true`（デフォルト）なら、写し始めから理想の構図になります。`false`にすると、元の向きから相手を探すように動きます。
- `TargetEntities`が空のままでは、収める相手がいません。エディタで決める場合は`WeightedTargets`に入れます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Base class for camera modifiers that frame a target.
fort_base_framing_camera_modifier<native><public> := class<abstract>(camera_modifier):
    # Targets to frame, mapping each target entity to the weight it contributes to the framing calculation.
    var TargetEntities<public>:[entity]float = external {}

    @editable
    var WeightedTargets<native><protected>:[]fort_weighted_target_entity = external {}

    @editable
    # Whether to frame the target with the ideal framing immediately on the first frame.
    ShouldInitializeWithIdealFraming<native><public>:logic = external {}

    @editable
    # The ideal horizontal screen-space position of the target.
    var IdealFramingLocationScreenSpaceLeft<native><public>:float = external {}

    @editable
    # The ideal vertical screen-space position of the target.
    var IdealFramingLocationScreenSpaceUp<native><public>:float = external {}

    @editable
    # The damping factor for how fast the framing recenters on the target.
    var ReframeDampingFactor<native><public>:float = external {}

    @editable
    # If valid, the recentering damping factor will interpolate between LowReframeDampingFactor and ReframeDampingFactor as the target moves between the ideal target position and the boundaries of the hard-zone.
    # If invalid, no interpolation occurs and the damping factor is always equal to ReframeDampingFactor.
    var LowReframeDampingFactor<native><public>:?float = external {}

    @editable
    # The time spent ramping up the reframing after exiting the dead zone. If set to zero or a negative value, reframing will immediately restart once the target has exited the dead zone. Otherwise the ReframeDampingFactor will interpolate from zero to its desired value over the specified amount of seconds.
    var ReengageTimeSeconds<native><public>:float = external {}

    @editable
    # The time spent ramping down the reframing after entering the dead zone. If set to zero or a negative value, reframing will immediately stop once the target has entered the dead zone. Otherwise, the ReframeDampingFactor will interpolate towards zero over the specified amount of seconds.
    var DisengageTimeSeconds<native><public>:float = external {}

    @editable
    # How far ahead to look in time when attempting to anticipate the movement of the target.
    var TargetMovementAnticipationTimeSeconds<native><public>:float = external {}

    @editable
    # The size of the dead zone, i.e. the zone inside which the target can freely move.
    # Sizes are expressed screen percentages around the desired framing location.
    var DeadZoneScreenSpaceLeft<native><public>:float = external {}

    @editable
    # The size of the dead zone, i.e. the zone inside which the target can freely move.
    # Sizes are expressed screen percentages around the desired framing location.
    var DeadZoneScreenSpaceRight<native><public>:float = external {}

    @editable
    # The size of the dead zone, i.e. the zone inside which the target can freely move.
    # Sizes are expressed screen percentages around the desired framing location.
    var DeadZoneScreenSpaceTop<native><public>:float = external {}

    @editable
    # The size of the dead zone, i.e. the zone inside which the target can freely move.
    # Sizes are expressed screen percentages around the desired framing location.
    var DeadZoneScreenSpaceBottom<native><public>:float = external {}

    @editable
    # The margins of the soft zone, i.e. the zone inside which the reframing will engage, in order to bring the target back towards the ideal framing position. If the target is outside of the soft zone, it will be forcibly and immedialy brought back to its edges, so this zone also defines the "hard" or "safe" zone of framing. Sizes are expressed in screen percentages from the edges.
    var SoftZoneScreenSpaceLeft<native><public>:float = external {}

    @editable
    # The margins of the soft zone, i.e. the zone inside which the reframing will engage, in order to bring the target back towards the ideal framing position. If the target is outside of the soft zone, it will be forcibly and immedialy brought back to its edges, so this zone also defines the "hard" or "safe" zone of framing. Sizes are expressed in screen percentages from the edges.
    var SoftZoneScreenSpaceRight<native><public>:float = external {}

    @editable
    # The margins of the soft zone, i.e. the zone inside which the reframing will engage, in order to bring the target back towards the ideal framing position. If the target is outside of the soft zone, it will be forcibly and immedialy brought back to its edges, so this zone also defines the "hard" or "safe" zone of framing. Sizes are expressed in screen percentages from the edges.
    var SoftZoneScreenSpaceTop<native><public>:float = external {}

    @editable
    # The margins of the soft zone, i.e. the zone inside which the reframing will engage, in order to bring the target back towards the ideal framing position. If the target is outside of the soft zone, it will be forcibly and immedialy brought back to its edges, so this zone also defines the "hard" or "safe" zone of framing. Sizes are expressed in screen percentages from the edges.
    var SoftZoneScreenSpaceBottom<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `TargetEntities` | `[entity]float` | 収める相手と、その重み。 |
| `WeightedTargets` `@editable` | `[]fort_weighted_target_entity` | エディタで決める、収める相手と重み。 |
| `ShouldInitializeWithIdealFraming` `@editable` | `logic` | 最初から理想の構図で写し始めるか。 |
| `IdealFramingLocationScreenSpaceLeft` / `…Up` `@editable` | `float` | 相手を置く画面の位置（横 / 縦）。 |
| `ReframeDampingFactor` `@editable` | `float` | 理想の位置へ戻す速さ。 |
| `LowReframeDampingFactor` `@editable` | `?float` | 入れておくと、理想の位置に近いほどこの速さに寄る。`false`なら使わない。 |
| `ReengageTimeSeconds` `@editable` | `float` | デッドゾーンを出てから、戻す速さが上がりきるまでの秒数。0以下ならすぐ。 |
| `DisengageTimeSeconds` `@editable` | `float` | デッドゾーンに入ってから、止まるまでの秒数。0以下ならすぐ。 |
| `TargetMovementAnticipationTimeSeconds` `@editable` | `float` | 相手の動きを何秒先まで見込むか。 |
| `DeadZoneScreenSpaceLeft` / `Right` / `Top` / `Bottom` `@editable` | `float` | 相手が自由に動ける範囲（理想の位置からの割合）。 |
| `SoftZoneScreenSpaceLeft` / `Right` / `Top` / `Bottom` `@editable` | `float` | すぐ引き戻す範囲（画面の端からの割合）。 |

## 関連
- [fort_weighted_target_entity](../fort_weighted_target_entity/README.md)
- [camera_modifier](../../Verse/camera_modifier/README.md)
