# progress_based_mesh_device

> 要約: 進行の変化をメッシュの遷移に結びつけるデバイス。進行に応じてメッシュが遷移する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# This device is used to associate changes in progression with a mesh transition. As the device's progression changes, it will transition between a set of defined meshes.
# The ThresholdMesh field can be found under the 'Visuals' category on an instance of a progress_based_mesh_device in Unreal Editor Fortnite.
progress_based_mesh_device<public> := class<concrete><final>(creative_device_base):
    # This value maps to the 'ProgressTarget' user option.
    #  The target Progress goal of this value.
    #  Setting this value will clamp it between 0 and 100.
    #  If 'ProgressTarget' is set to a value lower than 'CurrentProgress', 'CurrentProgress' will be clamped to 'ProgressTarget', and fire any threshold related events.
    var ProgressTarget<public>:float = external {}

    # The current progress this device has made towards its ProgressTarget.
    #  This value will be clamped between 0 and Progress Target.
    #  Modifying this value will cause changes Mesh Changes corresponding to your defined ThresholdMeshes.
    var CurrentProgress<public>:float = external {}

    # The current state of this device.
    var ProgressState<public>:progress_device_state = external {}

    # This value maps to the 'ProgressRate' user option.
    #  When this device is in the Progress state, 'CurrentProgress' will be increased by this value per second until it reaches the 'ProgressTarget'.
    #  Utilizing this value is not required, as 'CurrentProgress' can also be modified directly.
    var ProgressRate<public>:float = external {}

    # This value maps to the 'RegressRate' user option.
    #  When this device is in the Regress state, 'CurrentProgress' will be decreased by this value per second until it reaches the 0.
    #  Utilizing this value is not required, as 'CurrentProgress' can also be modified directly.
    var RegressRate<public>:float = external {}

    # This event is fired whenever 'CurrentProgress' reaches the 'ProgressTarget'.
    FillEvent<public>:listenable(tuple()) = external {}

    # This event is fired whenever 'CurrentProgress' reaches 0.
    EmptyEvent<public>:listenable(tuple()) = external {}

    # This event is fired whenever 'CurrentProgress' value gets changed, whether through direct modification, or as a result of the Progress or Regress state.
    ProgressChangeEvent<public>:listenable(float) = external {}

    # # This event fires whenever this device changes meshes as a result of 'CurrentProgress' value causing a new Threshold to be met.
    #  The ThresholdMeshe field can be found under the 'Visuals' category on an instance of a progress_based_mesh_device in Unreal Editor Fortnite.
    ProgressThresholdCrossEvent<public>:listenable(float) = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ProgressTarget` | `var ProgressTarget<public>:float = external {}` | 進行度の目標値で、ユーザーオプション 'ProgressTarget' に対応する。設定した値は 0 から 100 の範囲に収められる。'ProgressTarget' を 'CurrentProgress' より小さい値にすると、'CurrentProgress' は 'ProgressTarget' に切り詰められ、しきい値関連のイベントが発生する。 |
| `CurrentProgress` | `var CurrentProgress<public>:float = external {}` | この device が ProgressTarget に向けて現在までに進んだ進行度。値は 0 から Progress Target の範囲に収められる。変更すると、定義した ThresholdMeshes に応じてメッシュが切り替わる。 |
| `ProgressState` | `var ProgressState<public>:progress_device_state = external {}` | この device の現在の状態。 |
| `ProgressRate` | `var ProgressRate<public>:float = external {}` | 進行の速さで、ユーザーオプション 'ProgressRate' に対応する。device が Progress 状態のとき、'CurrentProgress' は 'ProgressTarget' に達するまで 1 秒ごとにこの値だけ増える。'CurrentProgress' は直接変更することもできるので、この値の利用は必須ではない。 |
| `RegressRate` | `var RegressRate<public>:float = external {}` | 後退の速さで、ユーザーオプション 'RegressRate' に対応する。device が Regress 状態のとき、'CurrentProgress' は 0 になるまで 1 秒ごとにこの値だけ減る。'CurrentProgress' は直接変更することもできるので、この値の利用は必須ではない。 |
| `FillEvent` | `FillEvent<public>:listenable(tuple()) = external {}` | 'CurrentProgress' が 'ProgressTarget' に達するたびに発生するイベント。 |
| `EmptyEvent` | `EmptyEvent<public>:listenable(tuple()) = external {}` | 'CurrentProgress' が 0 になるたびに発生するイベント。 |
| `ProgressChangeEvent` | `ProgressChangeEvent<public>:listenable(float) = external {}` | 直接の変更でも Progress や Regress 状態によるものでも、'CurrentProgress' の値が変わるたびに発生するイベント。 |
| `ProgressThresholdCrossEvent` | `ProgressThresholdCrossEvent<public>:listenable(float) = external {}` | 'CurrentProgress' の値が新しいしきい値を満たし、この device がメッシュを切り替えるたびに発生するイベント。ThresholdMeshe フィールドは、Unreal Editor Fortnite で progress_based_mesh_device のインスタンスの 'Visuals' カテゴリにある。 |
