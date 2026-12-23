# array

> 要約: 配列の範囲外はどうなるのか、要素を書き換えようとしてエラーになった、コピーした配列まで変わるのか、といった疑問をまとめました。
> 対象: UEFN v44.00 ／ 確かさ: 単体実行で確認

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

array_demo_device := class(creative_device):
    # どちらかが範囲外なら失敗し、途中の更新は残らない
    Swapped(Values:[]int, I:int, J:int)<transacts><decides>:[]int =
        var Result:[]int = Values
        X := Result[I]
        Y := Result[J]
        set Result[I] = Y
        set Result[J] = X
        Result

    OnBegin<override>()<suspends>:void =
        if (New := Swapped[array{1, 2, 3}, 0, 2], First := New[0]):
            Print("first={First}")
```

Swappedは、I番目とJ番目を入れ替えた配列を返す関数です。添字は角かっこで`A[I]`と書いて、`0 <= I < A.Length`のときだけ成功します。

範囲外や負の添字は失敗になるだけで、実行時エラーにはなりません。どちらかの添字が範囲外ならSwapped全体が失敗するので、途中まで書き換えた中身も残りません。例外のようには扱わず、`if`や`or`で受けてあげます。

## 書き方
```verse
# 断片
A := array{10, 20, 30}
Empty:[]int = array{}
G := array{array{1, 2}, array{3}}     # 多次元は配列の配列。行の長さは違ってよい
```

`[]t`は値型の配列です。`(`と`)`で添字を書くタプルと違うので、`A(0)`はV3511になります。floatの添字はV3509です。

## 要素の書き換え
要素は`set A[I] = V`で更新します。失敗する可能性があるので、失敗コンテキストの外で書くとV3512です。右辺には失敗する可能性がある式を書けないので（V3502）、先に束縛しておきます。

`set A[5] = 9`のように範囲外へ書くと失敗して、長さは伸びません。`set A.Length = 3`のように長さを変えることもできません（V3509）。末尾に足したい場合は、`set A += array{X}`を使います。連結は`+`です。

中身がstructの場合は、`A`が`var`で`struct<computes>`なら`set A[0].X = 3`が通ります。`<computes>`の無いstructではV3509になるので、要素を丸ごと差し替えてください。classの要素は、`X`が`var`なら書けます。

同じ条件の中で後から失敗すると、要素の更新も元に戻ります。

## コピーと比較
`B := A`とした後で`A[0]`を書き換えても、`B`は変わりません。引数で渡した場合も同じで、後から元を変えても相手には伝わりません。ただし、要素がclassの場合は参照が共有されます。

`=`は、長さ・順番・値をすべて比べます。`[]int`は`[]comparable`に代入できますが、mapのキーにはできません（v44.10時点。stringは別です）。

## ループするとき
`for (I -> X : A)`で、添字と要素を一緒に取れます。回している最中に`A`を伸ばしても、回数は開始時の長さのままです。

`0..A.Length`で回すと、`..`は終端を含むので1つ多くなります。ここは間違えやすいので気を付けてください。

## そのほか
要素単位の更新と末尾への追加にかかる時間は、配列の大きさにほぼ依存しません。配列全体を代入するとコピーになります。

`string`も配列なので、同じ規則が当てはまります（[string](string.md)）。削除・挿入・検索などは、標準の拡張メソッドを使います（[arrayのAPI](../verse-api/Verse/array/README.md)）。

## 確認したこと
- 確認済み（v44.00）: `B := A`の後の更新が`B`に伝わらないこと。`for`で回している最中に追加しても回数が変わらないこと。範囲外の添字は読み書きとも失敗して、長さが変わらないこと。
- 片側だけ確認: 要素単位の更新と末尾への追加にかかる時間が、配列の大きさにほぼ依存しないこと。

## 関連
[for](for.md) ／ [string](string.md) ／ [tuple](tuple.md) ／ [map](map.md) ／ [failure](failure.md) ／ [arrayのAPI](../verse-api/Verse/array/README.md)
