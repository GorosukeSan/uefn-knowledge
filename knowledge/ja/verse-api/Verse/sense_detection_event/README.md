# sense_detection_event

> 要約: 「見えた」「聞こえた」「触れた」の知らせに共通する、親のイベントです。どの感覚で気付いたかを問わずに、1か所で受け取れます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
見張りのNPCに、音でも姿でも同じように警戒させたいときに使います。感覚ごとの詳しい値が要るなら、[sight_detection_event](../sight_detection_event/README.md)・[hearing_detection_event](../hearing_detection_event/README.md)・[touch_detection_event](../touch_detection_event/README.md)のほうにキャストします。

このイベントだけを単独でサブスクライブする関数はありません。[sight_detector_component](../sight_detector_component/README.md)などの`Subscribe`に受け手の`entity`を渡し、その`OnReceive`で受け取ります。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 視覚と聴覚の Subscribe に渡した、受け手の entity に付ける
guard_alert_component<public> := class<final_super>(component):
    # 最後に気付いた相手
    var LastNoticed<private>:?entity_handle = false

    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            # 見えたか聞こえたかは問わない
            Detection := sense_detection_event[SceneEvent]
            Detection.DetectionState <> sense_detection_state.Inactive
        then:
            set LastNoticed = option{Detection.DetectedEntity}
        false

    # 追いかける相手。まだ気付いていないか、相手が消えていれば失敗する
    GetTarget<public>()<transacts><decides>:entity =
        LastNoticed?.GetEntity[]
```

目と耳の両方の`Subscribe`に同じ`entity`を渡しておけば、この1つで足ります。`Inactive`を無視しているのは、見失った後も最後の相手を追わせるためです。すぐにあきらめさせたいなら、`Inactive`で`LastNoticed`を空にします。

## 動きと注意点
`DetectedEntity`は`entity`そのものではなく、`entity_handle`です。使うときに`GetEntity[]`で取り出し、失敗したら相手はもういないと考えます。

[自作の感覚](../spatial_sense_detector/README.md)を作るときは、このクラスを継承して、匂いの強さのような値を足したイベントを作れます。受け取る側のコードは、このページのままで動きます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Common fields on every sense detection event.
sense_detection_event<public> := class(scene_event):
    # The entity this perception attributes to.
    DetectedEntity<public>:entity_handle

    # Whether this event begins, ends, or is a single instant detection.
    DetectionState<public>:sense_detection_state
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `DetectedEntity` | `entity_handle` | 気付いた相手。 |
| `DetectionState` | `sense_detection_state` | 始まった、終わった、一瞬だけ、のどれか。 |

## 関連
- [sense_detection_state](../sense_detection_state/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
