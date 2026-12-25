# array

> 要約: 配列の範囲外はどうなるのか、要素を書き換えようとしてエラーになった、コピーした配列まで変わるのか、といった疑問をまとめました。
> 対象: UEFN v44.00

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

array_demo_device := class(creative_device):
    # どちらかが範囲外なら失敗する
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

Swappedは、I番目とJ番目を入れ替えた配列を返す関数です。インデックスは角かっこで`A[I]`と書いて、`0 <= I < A.Length`のときだけ成功します。

範囲外や負のインデックスは失敗になるだけで、実行時エラーにはなりません。Swappedでは先に`X`と`Y`を読んでいるので、どちらかが範囲外なら、書き換える前に全体が失敗します。例外のようには扱わず、`if`や`or`で受けてあげます。

## 書き方
```verse
A := array{10, 20, 30}
Empty:[]int = array{}
G := array{array{1, 2}, array{3}}     # 多次元は配列の配列。行の長さは違ってよい
```

`[]t`は、`t`型の値を並べた配列です。インデックスをタプルのように丸かっこで`A(0)`と書くと、V3511になります。floatのインデックスはV3509です。

## 要素の書き換え
要素は`set A[I] = V`で更新します。失敗する可能性があるので、`if`の条件のような[失敗コンテキスト](failure.md)の外で書くとV3512です。右辺には失敗する可能性がある式を書けないので（V3502）、先に変数に入れておきます。

`set A[5] = 9`のように範囲外へ書くと失敗して、長さは伸びません。`set A.Length = 3`のように長さを変えることもできません（V3509）。末尾に足したい場合は、`set A += array{X}`を使います。連結は`+`です。

要素が`struct<computes>`なら、`set A[0].X = 3`のようにフィールドだけを書き換えられます（`A`は`var`）。`<computes>`の無いstructではV3509になるので、要素を丸ごと差し替えてください。要素がclassの場合は、フィールドの`X`が`var`なら書けます。

同じ条件の中で後から失敗すると、要素の更新も元に戻ります。

### 通る形とエラーになる形
`A`は`var A:[]int`とします。

| 書き方 | 結果 |
|---|---|
| `set A[0] += 5` | 通ります（失敗コンテキストの中） |
| `set A[0] = A[1]` | V3502。`X := A[1]`で受けてから`set A[0] = X` |
| `set A += array{4}`、`set A += (4, 5)` | 通ります |
| `set A += 4` | V3509。`array{4}`で包みます |
| `set A += B`（`B`は`[]any`） | V3509 |
| `set A = false`、`A:[]int = false` | 通ります。空の配列になります |
| `A:[]int = map{}` | V3509 |
| `array{1} + array{"a"}` | 通ります。`[]comparable`になるので、`[]int`には入りません |
| `A.Length()` | V3509（`Length`は関数ではありません） |

引数が`[]int`1つの関数`F`は、`F(1, 2, 3)`と並べて呼べます。`F(1)`はタプルにならないのでV3509です。1つだけなら`F(array{1})`と書きます。

## コピーと比較
`B := A`とした後で`A[0]`を書き換えても、`B`は変わりません。引数で渡した場合も同じで、後から元を変えても相手には伝わりません。ただし、要素がclassの場合は参照が共有されます。

`=`は、長さ・順番・値をすべて比べます。要素の型がより広い配列には代入できるので、`[]int`は`[]comparable`や`[]any`に入ります。逆向きと、`[]int`から`[]float`はエラーです。

配列は、mapのキーにはできません（v44.10時点。stringは別です）。

## ループするとき
`for (I -> X : A)`で、インデックスと要素を一緒に取れます。回している最中に`A`を伸ばしても、回数は開始時の長さのままです。

`0..A.Length`で回すと、`..`は最後の値も含むので1つ多くなります。ここは間違えやすいので気を付けてください。`0..A.Length - 1`と書けば大丈夫です。空の配列でも、1回も回らないだけで失敗はしません。

## 探す・外す・置き換える関数
標準の拡張メソッドがあります。`L := array{10, 20, 30, 20}`で呼んだ結果は次のとおりです。

| 書き方 | 結果 | 失敗するとき |
|---|---|---|
| `L.Find[20]` | `1`（最初に見つかった番号） | 値が無い |
| `L.Last[]` / `L.Last[1]` | `20` / `30`（末尾 / 末尾の1つ前） | 空の配列、範囲外 |
| `L.Slice[1, 3]` | `20, 30`（終わりの番号は含まない） | 範囲外 |
| `L.Insert[1, array{99}]` | `10, 99, 20, 30, 20` | 範囲外 |
| `L.RemoveElement[0]` | `20, 30, 20`（番号で外す） | 範囲外 |
| `L.RemoveFirstElement[20]` | `10, 30, 20`（値で1つ外す） | 値が無い |
| `L.RemoveAllElements(20)` | `10, 30` | 失敗しません |
| `L.Remove[1, 3]` | `10, 20`（範囲で外す） | 範囲外 |
| `L.ReplaceElement[0, 5]` | `5, 20, 30, 20` | 範囲外 |
| `L.ReplaceFirstElement[20, 7]` | `10, 7, 30, 20` | 値が無い |
| `L.ReplaceAllElements(20, 7)` | `10, 7, 30, 7` | 失敗しません |
| `L.ReplaceAll(array{20, 30}, array{9})` | `10, 9, 20`（続いた並びを置き換える） | 失敗しません |

どれも元の配列は変えずに、新しい配列や値を返します。中身を変えたいときは、`if (New := L.RemoveElement[0]) { set L = New }`のように入れ直してください。

失敗しない関数は丸かっこで呼びます。`L.RemoveAllElements[20]`や`L.Last()`のように、かっこを間違えるとV3511です。また、値で探す関数（`Find`、`RemoveFirstElement`など）は、`<unique>`の無い普通のclassの配列では使えません（V3509）。

`Add`、`First`、`Contains`はありません。追加は`set L += array{X}`、先頭は`L[0]`、含むかどうかは`L.Find[X]`で書けます。使用例は[arrayのAPI](../verse-api/Verse/array/README.md)にあります。

## そのほか
UEFNの外のVerse実行環境で測ると、要素単位の更新と末尾への追加にかかる時間は、配列が大きくなってもほとんど変わりませんでした。配列全体を代入するとコピーになります。

`string`も配列なので、同じ規則が当てはまります（[string](string.md)）。

## 関連
[for](for.md) ／ [string](string.md) ／ [tuple](tuple.md) ／ [map](map.md) ／ [failure](failure.md) ／ [arrayのAPI](../verse-api/Verse/array/README.md)
