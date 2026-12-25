# map（`[k]v`）

> 要約: mapへの追加がエラーになる、キーを削除できない、というときのために、`[k]v`の使い方と回避策を紹介します。
> 対象: UEFN v44.00

## 基本の書き方
```verse
var Scores:[string]int = map{"Ada" => 10}
if (set Scores["Bob"] = 5) {}          # 追加・更新
Score := Scores["Ada"] or 0            # 取り出す。キーが無ければ 0
for (Name -> Value : Scores):
    Print("{Name}={Value}")
```

`[k]v`は、キーと値の組を集めた型です。上の`[string]int`なら、stringのキーでintの値を取り出せます。空のmapは`M:[string]int = map{}`と書きます。型の違う値やキーを混ぜると、共通の型になります。

取り出すのは`M[K]`で、無いキーでは失敗します。無いときのデフォルト値は、`M[K] or 値`の形で付けられます。`for (K -> V : M)`でキーと値、`for (V : M)`で値だけを回せます。

追加と更新は`set M[K] = V`です。`if`の条件や`<decides>`の関数の中のような、[失敗コンテキスト](failure.md)に書く必要があります。外に書くとV3512です。既にあるキーの更新でも同じなので気を付けてください。

### 通る形とエラーになる形
`M`は`var M:[int]int`とします。

| 書き方 | 結果 |
|---|---|
| `set M[1] += 1` | 通ります。キーが無いと失敗します |
| `set M[1] = M[2]` | V3502。`X := M[2]`で受けてから`set M[1] = X` |
| `set M = map{}` | 通ります。空になります |
| `set M["a"] = 1` | V3509 |
| `M["a"]`（読むだけ） | 警告V2017が出て、必ず失敗します |
| `M:[int]int = false`、`= array{}` | V3509。空は`map{}`と書きます |
| `map{0 => A[0]}` | 通ります。`A[0]`が失敗すると、map全体が失敗します |
| `map{(0=1) => 1}`のように、キーが失敗する可能性のある式 | V3502 |

無いキーから数え始めたいときは、`+=`ではなく、失敗コンテキストの中で次のように書きます。

```verse
Current := M[1] or 0
set M[1] = Current + 1
```

値がstructの場合、`set M[1].X = 5`とフィールドだけ書き換えられるのは`struct<computes>`です。`<computes>`が無いとV3509になります。どちらにしても、キーが無ければ失敗します。

## キーを削除したいとき
UEFN v44.10には、キーを1つだけ消す書き方がありません。消したいキー以外を入れ直して、新しいmapを作ってあげましょう。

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

RemoveKeyは、`K`以外のキーを`R`に入れ直して返す関数です。Runでは、残った3番の値を取り出して表示しています。

`set M[K] : false`という削除の書き方は、開発中のUE6で作られている機能です。UEFN v44.10ではコンパイルエラー（V3502かV3549）になります。

## キーにできる型
| 型 | 可否 |
|---|---|
| int・float・rational・logic・char・char32・string・enum・`comparable` | 可 |
| `class<unique>`とその派生、`interface<unique>`、`agent`・`player`・`entity`・`component`・`team` | 可 |
| option・tuple・struct | 中身が全部キーにできる型なら可 |
| string以外の配列、map | 不可（V3502「not yet implemented」） |
| 配列やmapを含むもの（`?[]int`、`tuple([]int, int)`、`[]int`のフィールドを持つstruct） | 不可（V3502） |
| 普通のclassとinterface、`any`、`type`、関数、`message`、`weak_map`、`creative_device`とその派生 | 不可（V3509） |

V3502の型は`=`では比べられるけれど、キーにはまだできない型です。V3509の型は、`=`で比べることもできません。配列をキーにしたいときは、要素の数が決まっているならtupleやstructにするか、文字列にまとめてあげましょう。

## 順番の決まり

順番は挿入順です。既にあるキーを`set`しても、位置は変わりません。

リテラルにキーが重複している場合は、値も位置も、後に書いたものになります。`map{1 => "a", 2 => "b", 1 => "c"}`は、`2 => "b"`、`1 => "c"`の順です。`ConcatenateMaps(A, B)`で連結する場合も同じで、両方にあるキーは、値も位置もBのものになります。`set`で更新したときだけ位置が変わらない、という違いがあるので気を付けてください。`M + N`という書き方はありません（V3509）。

`=`は順番も比べます。中身が同じでも、順番が違えば等しくありません。

## そのほかの注意

値型なので、`N := M`の後でMを変えても、Nは変わりません。

floatのキーは`=`と同じ扱いです。`0.0`と`-0.0`は同じキーで、NaNをキーにした値も、NaNで取り出せます。floatを持つstructをキーにした場合も同じです。structのキーは、フィールドを省いて作った値と、デフォルト値を書いて作った値が同じキーになります。

入れ子の`set H["x"][2] = 2`は、外側のキーが無いと失敗します。失敗コンテキストの中で追加したものは、失敗すると戻ります。

`for`で回している間に追加しても、回る回数は始めた時点の件数のままです。

## 関連
- [array](array.md) / [option](option.md) / [comparison](comparison.md) / [failure](failure.md) / [weak_map](weak_map.md)
