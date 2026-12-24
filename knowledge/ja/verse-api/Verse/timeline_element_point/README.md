# timeline_element_point
> 要約: [timeline](../timeline/README.md)の上の1点です。その時刻を通ったときに`Update`が1回呼ばれます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Timeline`

## 使いどころ
音を鳴らす、敵を出す、セリフを出す、のように瞬間で終わる処理に使います。続いている間ずっと動かしたいものは[timeline_element_span](../timeline_element_span/README.md)です。

## 使い方
渡した[event](../event/README.md)に合図を送る点です。処理そのものを外に置けるので、同じクラスを何度も使えます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Timeline }

signal_point := class(timeline_element_point):
    Signal:event() = event(){}

    Update<override>():?timeline_update_interrupt =
        Signal.Signal()
        false

AddCue(Sequence:timeline, At:float, Cue:event())<transacts>:void =
    NewPoint := signal_point:
        Time := At
        Signal := Cue
        CanUpdateBackwards := false
    if (Sequence.AddElement[NewPoint]) {}
```

`Time`にはデフォルト値が無く、作るときに省くと3600になります。

## 動きと注意点
`Update`は、続けてよければ`false`を返します。`option{timeline_update_interrupt{}}`を返すと、`timeline`の進行がそこで止まります。

最初の状態では、逆再生でも呼ばれます。敵が2回出るなど、逆向きで動くと困るものは`CanUpdateBackwards`を`false`にします。

`SetTime`は、無限大やNaNでもそのまま受け取ります。NaNにした点は一度も呼ばれないので、計算で時刻を決めるときは0で割っていないかを見てください（v44.10）。

詳細パネルで編集できるように`<concrete>`を付けるなら、`var Time<override>:float = 0.0`とデフォルト値を足します。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
# A timeline element that occupies a single point in time.Guaranteed to only update once when updated with continuous update ranges.
timeline_element_point<native><public> := class<abstract>(timeline_element):
    @available {MinUploadedAtFNVersion := 4410}
    @editable
    # Indicates whether this point should be updated when thetimeline is being updated in a forwards direction
    CanUpdateForwards<native><public>:logic = external {}

    @available {MinUploadedAtFNVersion := 4410}
    @editable
    # Indicates whether this point should be updated when thetimeline is being updated in a backwards direction
    CanUpdateBackwards<native><public>:logic = external {}

    @editable
    @editable {}
    # The time of this point. May be +/-Inf.NaN will never be updated or queried.
    var<private> Time<native><public>:float

    # Sets this point's time.
    SetTime<native><public>(NewTime:float)<transacts>:void

    @available {MinUploadedAtFNVersion := 4410}
    # Called when the timeline is updated with a range that overlaps this point.Returns an optional interrupt reason that prematurely terminates the current update loop when set.
    Update<native><native_callable><public>():?timeline_update_interrupt
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Time` | `float` | この点の時刻（秒）。作るときに必ず渡す。 |
| `CanUpdateForwards` | `logic` | 順方向に進むときに呼ぶか。 |
| `CanUpdateBackwards` | `logic` | 逆方向に進むときに呼ぶか。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetTime` | 時刻を変える。 |
| `Update` | この時刻を通ったときに呼ばれる。オーバーライドして使う。 |

## 関連
- [timeline](../timeline/README.md)
- [timeline_element_span](../timeline_element_span/README.md)
- [timeline_update_interrupt](../timeline_update_interrupt/README.md)
