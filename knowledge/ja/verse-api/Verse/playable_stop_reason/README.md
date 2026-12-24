# playable_stop_reason

> 要約: [playable](../playable/README.md)が止まった理由です。[timer](../timer/README.md)の`StopEvent`から届き、時間切れと途中停止を分けられます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
`case`で分けます。値があとから増える列挙（`enum<open>`）なので、`_`の分岐が無いとコンパイルできません。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# 時間内に終わったら true。だれかが Stop() を呼ぶまで待つ
AwaitChallenge(Limit:timer)<suspends>:logic =
    Limit.Play()
    case (Limit.StopEvent.Await()):
        playable_stop_reason.Explicit => true
        playable_stop_reason.Finished => false
        _ => false
```

「時間切れなら失敗、途中で止めたなら成功」のように、片方だけに結果を出したいときに役立ちます。

この値を届ける`timer`と`playable`は`@experimental`なので、公開する島では使えません（v44.10）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Enum used to describe why a playable stopped.
playable_stop_reason<public> := enum<open>:
    # Stopped because Stop() was called.
    Explicit
    # Stopped when naturally finished.
    Finished
```

## 値
| 値 | 意味 |
| --- | --- |
| `Explicit` | `Stop()`が呼ばれて止まった |
| `Finished` | 最後まで進んで終わった |
