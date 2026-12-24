# complete_objective_reason
> 要約: 目標やクエストが終わった理由を表す基底クラスです。`Complete`に渡し、`OnComplete`や完了のイベントで受け取ります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
達成したなら[succeed_objective_reason](../succeed_objective_reason/README.md)、もう達成できなくなったなら[fail_objective_reason](../fail_objective_reason/README.md)を渡します。このクラス自体は`<abstract>`なので、直接は作れません。

「時間切れ」と「全滅」を分けたいときは、2つのどちらかを継承して自分の理由を作ります。`fail_objective_reason`として調べる処理にも、そのまま当てはまります。

## 使い方
細かい理由から先に調べます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

time_up_reason := class(fail_objective_reason){}

ShowResult(Reason:complete_objective_reason):void =
    if (succeed_objective_reason[Reason]):
        Print("Clear")
    else if (time_up_reason[Reason]):
        Print("Time up")
    else:
        Print("Failed")
```

## 動きと注意点
失敗という状態は[objective_state](../objective_state/README.md)に無いので、成否を知る手がかりはこの理由だけです。あとで使うなら、届いたときに保存しておきます。

## 宣言
```verse
# Why an objective completed.
complete_objective_reason<native><public> := class<abstract><castable>:
```

## 関連
- [succeed_objective_reason](../succeed_objective_reason/README.md)
- [fail_objective_reason](../fail_objective_reason/README.md)
- [objective](../objective/README.md)
