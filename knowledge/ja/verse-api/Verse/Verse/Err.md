# Verse.Err

> 要約: メッセージを残して、Verseの処理を止めます。起きるはずのないことが起きたときの、最後の手段です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
戻り値を返さない関数なので、どんな型の値を返す場所にも書けます。値の決めようがない分岐を埋めるのに使えます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# 3 レーンのコース。ほかの番号で呼ぶのは、呼ぶ側のバグ
GetLaneOffset(Lane:int)<computes>:float =
    case (Lane):
        0 => -300.0
        1 => 0.0
        2 => 300.0
        _ => Err("Lane must be 0, 1 or 2")
```

「お金が足りない」のように普段から起きることには使いません。そういう失敗は、`<decides>`か[result](../result/README.md)で呼んだ側に返します。

## 動きと注意点
- 次の行へは進まず、`defer`に書いた後片付けも実行されません（v44.00）。
- 止まるのは呼んだ関数だけではありません。`spawn`した処理の中で呼ぶと、呼び出し元と、同じデバイスから`spawn`していた別の処理も止まりました。別の`component`や別のデバイスの処理は動き続けました（v44.10）。
- 同じフレームでそれまでに行った変更はロールバックされます。直前の`Print`には`(Rolling Back)`と付きます（v44.00）。

## 宣言
```verse
# Halts the Verse runtime with error `Message`.
Err<native><public>(Message:string)<computes><predicts>:false
```

## 関連
- [result](../result/README.md)
- [実行時の症状から引く早見表](../../../uefn/01_VerseLanguage/RuntimeSymptoms.md)
