# continue

> 要約: ループで要素を飛ばそうと`continue`を書くとエラーになります。代わりに`for`のフィルタか`if`を使う書き方を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 飛ばしたいときの書き方
```verse
# 断片
for (X : Values, X > 0):
    Use(X)
```

Verseの`continue`は予約語で、書ける形はありません（v44.10時点）。書くと「将来のために予約」という内容のエラー、V3101になります。

飛ばしたい条件は、上のように`for`の括弧に書きます。括弧の中の失敗する可能性がある式が失敗した要素は、本体を実行せず、結果にも入りません（[for](for.md)）。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

continue_demo_device := class(creative_device):
    # continue の代わりにフィルタで飛ばす
    SumPositive(Values:[]int)<transacts>:int =
        var Sum:int = 0
        for (V : Values, V > 0):
            set Sum += V
        Sum

    OnBegin<override>()<suspends>:void =
        Print("sum={SumPositive(array{3, -1, 4})}")
```

正の数だけを足し合わせる関数です。`V > 0`を括弧に書いているので、-1は本体に入る前に飛ばされます。

本体の先頭で`continue`したくなったら、その条件を括弧へ移してあげましょう。本体で作る値も、括弧の中で束縛すれば条件にできます。

## 本体の途中で飛ばしたいとき

途中で飛ばしたい場合は、残りの処理を`if`の中に入れます。`loop`でも同じで、そのまま次の周に進みます。

## 名前にも使えません

`continue := 1`のように名前に使ってもV3101になります。同じように予約されている語には`yield`があります。

また、代わりに`return`を使うと、関数全体が終わってしまうので注意してください。

## 確認したこと
- ビルドで確認（v44.10）: UEFNのビルドでも、`continue`はV3101になること。

## 関連
[for](for.md) ／ [loop](loop.md) ／ [break](break.md)
