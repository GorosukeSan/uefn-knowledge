# movement_modulator_speed

> 要約: プレイヤーや乗り物を何倍の速さに、何秒間するかの設定です。`movement_modulator_device`で使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
[movement_modulator_device](../movement_modulator_device/README.md)に速度を伝える方法は2つあり、どちらもこの型を使います。

| やりたいこと | 渡し方 |
| --- | --- |
| 踏んだ人全員に付く、床の強さを変える | デバイスの`Speed`に`option{…}`で入れる |
| 1人にだけ、その場で決めた強さを付ける | `ApplyMovementSpeed(Agent, …)`に渡す |

`SpeedMultiplier`は元の速さに掛ける倍率です。`1.0`で変化なし、`1.0`より大きければ速く、小さければ遅くなるので、加速床だけでなく泥沼も作れます。

## 使い方
最初の2分は1.5倍、終盤は2倍になるダッシュ床です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

dash_floor_device := class(creative_device):

    @editable
    Modulator:movement_modulator_device = movement_modulator_device{}

    # 終盤に入るまでの秒数
    @editable
    SecondsUntilFinale:float = 120.0

    @editable
    NormalMultiplier:float = 1.5

    @editable
    FinaleMultiplier:float = 2.0

    @editable
    EffectSeconds:float = 3.0

    OnBegin<override>()<suspends>:void =
        SetFloorSpeed(NormalMultiplier)
        Sleep(SecondsUntilFinale)
        SetFloorSpeed(FinaleMultiplier)

    SetFloorSpeed(Multiplier:float):void =
        NewSpeed := movement_modulator_speed:
            SpeedMultiplier := Multiplier
            Duration := EffectSeconds
        set Modulator.Speed = option{NewSpeed}
```

値を入れ替えても、すでに効果が付いている人の速さは変わりません。次に床を踏んだときから新しい値になります。例の床なら最長でも3秒で切れるので、付け直す処理は要りません。

1人にだけ付ける方の使い方は、[movement_modulator_device](../movement_modulator_device/README.md)の薬のサンプルにあります。

## 動きと注意点
- 詳細パネルのデフォルトは、「スピード」（*Speed*）が1.5、「効果時間」（*Effect Duration*）が3秒です。
- デバイスの`Speed`は`?movement_modulator_speed`です。今の値を読むときは`if (Current := Modulator.Speed?)`で取り出し、速度の効果を無くすなら`false`を入れます。
- 効果を途中で消すには、デバイスの`ClearMovementSpeed(Agent)`を呼びます。

## 宣言
```verse
# Used by `movement_modulator_device.Speed` to set the speed multiplier and duration of the speed effect.
movement_modulator_speed<public> := class:
    # The `SpeedMultiplier` value that is applied to the default speed of the affected agent on activation.
    # An agent under the effects of the device will not have the new value applied, if this changes.
    var SpeedMultiplier<public>:float = external {}

    # The time, in seconds, the speed effect lasts on the agent.
    var Duration<public>:float = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `SpeedMultiplier` | `var float` | 元の速さに掛ける倍率。 |
| `Duration` | `var float` | 効果が続く秒数。 |

## 関連
- [movement_modulator_device](../movement_modulator_device/README.md)
- [範囲に入っている間だけ速くする](../../../uefn/06_Samples/SpeedZone.md)
