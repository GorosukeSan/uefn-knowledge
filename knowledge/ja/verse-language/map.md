# map（`[k]v`）

> 要約: mapへの追加がエラーになる、キーを削除できない、というときのために、`[k]v`の使い方と回避策を紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 単体実行で確認

## 基本の書き方

`[k]v`は、キーから値への値型の表です。リテラルは`map{1 => "a", 2 => "b"}`、空のmapは`M:[string]int = map{}`と書きます。型の違う値やキーを混ぜると、共通の型になります。

取り出すのは`M[K]`で、無いキーでは失敗します。`for (K -> V : M)`でキーと値、`for (V : M)`で値だけを回せます。

追加と更新は`set M[K] = V`です。失敗コンテキストに書く必要があり、外に書くとV3512になります。既にあるキーの更新でも同じなので、`if`の外に書かないようにしてください。

## キーを削除したいとき
（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

RemoveKey(M:[int]string, K:int)<transacts>:[int]string =
    var R:[int]string = map{}
    for (Key -> V : M, Key <> K):
        if (set R[Key] = V) {}
    R

Run()<transacts>:void =
    Left := RemoveKey(map{1 => "a", 2 => "b", 3 => "c"}, 2)
    Print(Left[3] or "none")
```

削除の`set M[K] : false`は、単体の実行環境（UE6）では動きますが、UEFN v44.00相当の型チェッカーではV3502になります。上のRemoveKeyのように、消したいキー以外を入れ直して作ってあげましょう。

Runでは、残った3番の値を取り出して表示しています。無いキーの既定値は、`M[K] or 値`の形で付けられます。

## キーにできる型
| 型 | 可否 |
|---|---|
| int・float・char・string・enum・option・tuple・struct（全フィールドがcomparable）・`class<unique>` | 可 |
| 普通のclass、`any` | 不可（V3509） |
| `[]int`やmap（string以外の配列）、配列を含むtuple | 不可（V3502「not yet implemented」） |

## 順番の決まり

順番は挿入順です。既にあるキーを`set`しても、位置は変わりません。

リテラルにキーが重複している場合は、後の値が勝ち、位置は最初のものになります。`ConcatenateMaps(A, B)`で連結する場合も同じで、値はB、位置はAです。`M + N`という書き方はありません（V3509）。

`=`は順番も比べます。中身が同じでも、順番が違えば等しくありません。

## そのほかの注意

値型なので、`N := M`の後でMを変えても、Nは変わりません。

floatのキーは`=`と同じ扱いです。`0.0`と`-0.0`は同じキーで、NaNは同じNaNで引けます。

入れ子の`set H["x"][2] = 2`は、外側のキーが無いと失敗します。失敗コンテキストの中で追加したものは、失敗すると戻ります。

`for`で回している間に追加しても、回る回数は始めた時点の件数のままです。

## 確認したこと
- 確認済み（v44.00）: UEFNのセッションでも単体の実行環境と同じ結果だったこと（追加・更新の順番、structのキーで省いたフィールドは既定値と同じキーになること、floatを持つstructのキー、tupleのキー）。

## 関連
- [array](array.md) / [option](option.md) / [comparison](comparison.md) / [failure](failure.md) / [weak_map](weak_map.md)
