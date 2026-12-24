# objective_error
> 要約: 目標を始める、止める、終えるのを断るときに返すエラーの基底クラスです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
[objective](../objective/README.md)の`CanActivate`、`CanDeactivate`、`CanComplete`で返します。断る理由ごとに派生クラスを作ると、呼んだ側で理由を見分けられます。

## 使い方
鍵を開けるまで始められない目標と、断られた理由を調べる側です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

locked_error := class(objective_error){}

gate_objective := class(objective):
    Locked:locked_error = locked_error{}
    var Unlocked:logic = false

    CanActivate<override>()<reads>:result(void, []objective_error) =
        if (Unlocked?):
            MakeSuccess()
        else:
            MakeError(array{Locked})

TryStart(Goal:gate_objective)<transacts>:void =
    Started := Goal.Activate()
    if (Errors := Started.GetError[]):
        for (Error : Errors, locked_error[Error]):
            Print("Find the key first")
```

## 動きと注意点
エラーは配列で返るので、理由を2つ以上まとめて返せます。

二重に`Activate`したときのように、エンジンが返すエラーもあります。こちらは自分の型にはキャストできません。どちらにも当てはまらない場合の処理も用意しておきます。

## 宣言
```verse
# Returned when an objective lifecycle call cannot be honored.
objective_error<native><public> := class<abstract><computes><castable>:
```

## 関連
- [objective](../objective/README.md)
- [quest_error](../quest_error/README.md)
