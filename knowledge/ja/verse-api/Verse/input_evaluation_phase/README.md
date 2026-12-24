# input_evaluation_phase

> 要約: 1回の入力が、押し始めてから離すまでのどの段階にあるかを表します。[input_event](../input_event/README.md)の`Phase`で届きます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Input`

## 使い方
入力は`BeginDetect`で始まり、`EndDetect`で終わります。その間に、成立すれば`TriggerActivation`、成立する前に離せば`CancelActivation`が入ります。長押しのように時間がかかる操作では、結果が決まるまで`DetectionOngoing`が毎フレーム届きます。

どの段階を使うかは、[input_events](../input_events/README.md)の5つのイベントと同じ考え方で選べます。1回押したら1回だけ動かすなら`BeginDetect`です。`Jump`の`TriggerActivation`は、押したときと離したときの2回届きます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Input }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 長押しゲージを出し、進め、消す
hold_gauge_component<public> := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Event := logic_input_event[SceneEvent]):
            case (Event.Phase):
                input_evaluation_phase.BeginDetect => Print("ゲージを出す")
                input_evaluation_phase.DetectionOngoing => Print("{Event.ElapsedSeconds}")
                input_evaluation_phase.TriggerActivation => Print("成立")
                input_evaluation_phase.CancelActivation => Print("途中で離した")
                input_evaluation_phase.EndDetect => Print("ゲージを消す")
        false
```

## 動きと注意点
`BeginDetect`と`EndDetect`は、成立してもしなくても必ずセットで届きます。表示を消す処理は`EndDetect`に置くと、消し忘れがありません。

`@experimental`なので、公開する島では使えません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# The phase of an input_action's evaluation lifecycle. Each input action progresses through these phases from BeginDetect to EndDetect. The names match the events on input_events:
# 
# /-----------<-------\
# BeginDetect -> DetectionOngoing -> TriggerActivation -> EndDetect
# /\                         /\                                            /
# \---------------------> CancelActivation ----------------------/
input_evaluation_phase<native><public> := enum:
    # Detection has started - e.g. a required key was just pressed. Always fires once at the start of every lifecycle, regardless of whether the action ultimately triggers or is canceled.
    BeginDetect
    # Detection is in progress - fires every tick between BeginDetect and either TriggerActivation or CancelActivation. Useful for input that requires a hold duration or continuous sampling.
    DetectionOngoing
    # The input met all required conditions and successfully fired. This is the phase to bind to for most activation logic, such as Jump on press.
    TriggerActivation
    # The input was canceled before it could complete evaluation - e.g. a key was released before a Press and Hold time threshold was met.
    CancelActivation
    # Detection has finished. Always fires as the terminal phase of a lifecycle, paired with the original BeginDetect.
    EndDetect
```

## 値
| 値 | 意味 |
| --- | --- |
| `BeginDetect` | 押し始めた。必ず最初に1回届く |
| `DetectionOngoing` | 成立するかを判定中。毎フレーム届く |
| `TriggerActivation` | 成立した |
| `CancelActivation` | 成立する前に離された |
| `EndDetect` | 離した。必ず最後に1回届く |
