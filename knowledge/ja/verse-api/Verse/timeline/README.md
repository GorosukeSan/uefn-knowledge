# timeline
> 要約: 時間の上に「この時刻でこれをする」「この間はこれを続ける」を並べておき、まとめて動かすクラスです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Timeline`

## 使いどころ
イントロの演出やボスの攻撃の流れのように、`Sleep`を何段も重ねると直しにくくなる処理に向いています。巻き戻しや早送りもできます。

`Sleep`を2、3回つなぐだけなら、普通に書く方が短く済みます。また、このクラスはexperimentalなので、使った島は公開できません。

## 使い方
1秒と3秒に合図を出す演出です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Timeline }

cue_point := class(timeline_element_point):
    Text:string = ""

    Update<override>():?timeline_update_interrupt =
        Print(Text)
        false

PlayIntro(Length:float)<suspends>:void =
    Intro := timeline{}
    Ready := cue_point:
        Time := 1.0
        Text := "Ready"
    Go := cue_point:
        Time := 3.0
        Text := "Go"
    for (Cue : array{Ready, Go}):
        if (Intro.AddElement[Cue]) {}

    StartTime := GetSimulationElapsedTime()
    var PreviousTime:float = 0.0
    loop:
        Sleep(0.0)
        NowTime := GetSimulationElapsedTime() - StartTime
        Range := timeline_update_range:
            PreviousTime := PreviousTime
            CurrentTime := NowTime
        Result := Intro.Update(Range)
        set PreviousTime = NowTime
        if (Result.GetError[] or NowTime >= Length):
            break
    Intro.End(false)
```

`timeline`は、時計を持っていません。上の例のように、自分のループで「前の時刻からいまの時刻まで」を`Update`に渡して進めます。

## 呼ばれる順番
足した順ではなく、時刻の順に呼ばれます。同じ時刻の中では[Order](../timeline_element/README.md)の小さい方が先です。

`Update`に渡した範囲は、始まりの時刻を含まず、終わりの時刻を含みます。0→2、2→4と続けて呼んでも、時刻2の点は1回だけです。0から始めると、時刻0に置いた点は始まりなので呼ばれません。続きの範囲を渡していけば、抜けも重なりも起きません。

前の時刻より小さい時刻を渡すと、逆再生になります。区間も点も、逆の順で呼ばれます。

## 途中で止まるとき
`Update`は、途中で止められると理由の入ったエラーを返します。

| きっかけ | 理由 |
| --- | --- |
| 要素が[timeline_update_interrupt](../timeline_update_interrupt/README.md)を返した | 返したもの |
| 要素の中で同じ`timeline`の`Update`を呼んだ | [timeline_reentrant_update_interrupt](../timeline_reentrant_update_interrupt/README.md) |
| `End`の途中で`Update`を呼んだ | [timeline_end_in_progress_update_interrupt](../timeline_end_in_progress_update_interrupt/README.md) |

`if (Intro.Update(Range).GetError[]):`のように`if`の条件の中で直接呼ぶと、エラーが無いときに`Update`で動いた内容ごとロールバックされるので、サンプルのように先に`Result := Intro.Update(Range)`で受けてから`Result.GetError[]`を見てください。

止まったとき、すでに始まっていた区間の`End`は呼ばれません。片付けが要る区間があるなら、続けて自分で`End`を呼びます。

## 動きと注意点
演出を途中でやめるときは`End`を呼びます。始まっている区間だけ`End`が1回ずつ呼ばれ、もう一度`End`を呼んでも何も起きません。

`AddElement`は失敗することがある関数なので、`AddElement[...]`で呼びます。成功すると、足した要素の`cancelable`が返ります。

`timeline`を`@editable`にしても、詳細パネルから要素は足せません。要素を1つずつ`@editable`にしておき、始まるときに`AddElement`で足します。

この節と上の2つの節の動きは、v44.10で計ったものです。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# A timeline is a 1-dimensional arrangement of elements that pertain to specific times or ranges of time that define update behaviorbased on a given update range or delta-time. `timeline` can only be updated with an explicit range and has no discernable 'current'time or other state, allowing them to be composed together.See `playable_timeline` for a timeline implementation that supports playback.
timeline<native><public> := class:
    # Specifies the order of the first element that can possibly be updated in this timeline. 0 if the timeline is empty.
    var<private> FirstElementOrder<native><public>:rational = external {}

    # Specifies the order of the last element that can possibly be updated in this timeline. 0 if the timeline is empty.
    var<private> LastElementOrder<native><public>:rational = external {}

    # Add an timeline element to this timeline.To be replaced by AddDynamicField<timeline_element_field> once field reflection is available.
    AddElement<native><final><public>(Element:timeline_element)<transacts><decides>:cancelable

    # Retrieve all the elements on this timeline
    GetElements<native><final><public>()<reads>:[]timeline_element

    # Update this timeline by processing all elements for the specified range, and any end events relating to elements that overlapped the previous update range, but not the new range (if any).The provided range will be dissected at the time of any `timeline_element_point` or `timeline_element_span` Begin/End, with each dissection resulting in a full update of the timelineEvents are raised in chronological order from `Range.BeginTime` to `Range.EndTime`.Recursion/re-entrancy is supported and well defined: outer calls to this function will be immediately interrupted and return an error result,allowing timeline elements to 'jump' to a different time and have the current update cycle be interrupted.
    Update<native><final><public>(Range:timeline_update_range)<transacts>:result(void, ?timeline_update_interrupt)

    # End this timeline by calling End on any `timeline_element_span` that has had `Begin` called on it, but has not been ended yet.An optional reason can be provided, indicating why the timeline has ended.
    End<native><final><public>(Reason:?timeline_finish_reason):void
```

- `@available {MinUploadedAtFNVersion := 4410}`（v44.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `FirstElementOrder` | `rational` | 最初に動く要素の`Order`。空なら0。 |
| `LastElementOrder` | `rational` | 最後に動く要素の`Order`。空なら0。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddElement` | 点か区間を足す。`cancelable`を返す。 |
| `GetElements` | 入っている要素をすべて返す。 |
| `Update` | 渡した範囲の分だけ進める。 |
| `End` | 始まっている区間を終わらせる。 |

## 関連
- [timeline_element_point](../timeline_element_point/README.md)
- [timeline_element_span](../timeline_element_span/README.md)
- [timeline_update_range](../timeline_update_range/README.md)
- [timerとplayable](../../../uefn/01_VerseLanguage/TimerAndPlayable.md)
