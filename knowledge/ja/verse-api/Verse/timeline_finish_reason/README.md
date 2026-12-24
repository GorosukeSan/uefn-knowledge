# timeline_finish_reason
> 要約: [timeline](../timeline/README.md)を途中で打ち切るときに、`End`へ渡す理由の基底クラスです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Timeline`

## 使いどころ
理由を分ける必要が無ければ、`Sequence.End(false)`で足ります。

区間の片付け方を変えたいときに、このクラスを継承して自分の理由を作ります。「スキップされたら余韻を出さずに消す」のような場合です。渡した理由は、始まっている区間の`End`に届きます。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Timeline }

skipped_reason := class(timeline_finish_reason){}

scene_span := class(timeline_element_span):
    End<override>(Reason:?timeline_finish_reason):void =
        if (skipped_reason[Reason?]):
            Print("Hide at once")
        else:
            Print("Fade out")

Skip(Sequence:timeline):void =
    Sequence.End(option{skipped_reason{}})
```

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4410}
# Base class for all finish reasons that are supplied to timeline.End.
timeline_finish_reason<native><public> := class:
```

- `@available {MinUploadedAtFNVersion := 4410}`（v44.10 以降にアップロードしたプロジェクトで使える）

## 関連
- [timeline](../timeline/README.md)
- [timeline_element_span](../timeline_element_span/README.md)
