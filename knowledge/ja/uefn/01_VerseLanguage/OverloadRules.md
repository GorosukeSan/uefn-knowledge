# オーバーロードの規則（区別できない型の組み合わせ）

> 要約: 型が違うから大丈夫と思って同じ名前の関数を並べたら、曖昧エラー3518になった。そんなときのページです。「同じ値を受け取る可能性がある」引数型どうしは、オーバーロードできません。自作の型に演算子を付ける方法も紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## ぶつかりやすい形
int用とrational用、`?t`用とlogic用のように並べると、曖昧エラーになります（→ [CompileErrorCodes](CompileErrorCodes.md)）。タプルと複数の引数、配列の引数は自動で変換されるので、見た目が違うシグネチャでもぶつかります。uniqueなクラスはcomparableのサブタイプなので、`comparable`を受ける関数ともぶつかります。

### 1. オーバーロードできない組み合わせ
| 組み合わせ | 理由 |
|---|---|
| intとrational | intはrationalのサブタイプ |
| `?t`とlogic | どちらも`false`を受け取る |
| `[]t`と`[k]v`、関数型と配列 / map | 同じ値を受け取る可能性がある |
| interfaceと任意のclass | サブクラスがそのinterfaceを実装する可能性がある |
| 親子関係にあるクラス | 子の値は親の値でもある |
| `void`と何でも | `void`は何でも受け取る |
| 空タプルと配列、`tuple(a)`と`[int]a`、`tuple(int)`と`?int` | 値の表し方が重なる |
| `F(P:tuple(int,int))`と`F(X:int, Y:int)`と`F(:[]int)` | タプル↔引数↔配列の自動変換 |
| `comparable`とuniqueなクラス / int | uniqueな型とintはcomparableのサブタイプ |
| 範囲が重なるrefinement型どうし | 同じ値を受け取る可能性がある（重ならなければ可） |

エフェクトだけが違う、名前付き引数の順番だけが違う、デフォルト値の有無だけが違う、という場合もできません。関数と同じ名前の値も置けません。逆に、uniqueでない普通のクラスはcomparableと重ならないので、`comparable`の引数とオーバーロードできます。

### 2. サブクラスで同じ名前のメソッドを足すとき
親にあるメソッド名をサブクラスで定義するときは、親の全部のオーバーロードと区別できる引数型にします。そうでなければ、`<override>`でちょうど1つを上書きします。

例えば親が`F(:base_t)`を持っているのに、子の型`derived_t`で`F(:derived_t)`を足すと、曖昧でエラーになります。

### 3. `<suspends>`版と非suspends版
引数型が違えば、同じ名前で両方持てます。ただし、非suspendsの関数からsuspends版を直接呼ぶとエラーになるので、`spawn{}`で起動するか、呼ぶ側を`<suspends>`にしてください。

```verse
using { /Verse.org/Simulation }

# 告知を出す class。ラウンドの処理から AnnounceLater などを呼ぶ
announcer<public> := class:
    # すぐ表示する版
    Announce<public>(Text:string):void =
        Print(Text)

    # 待ち時間を受けて、待ってから表示する版（引数の型が区別できるので同じ名前で持てる）
    Announce<public>(Text:string, Delay:float)<suspends>:void =
        Sleep(Delay)
        Print(Text)

    # 非 suspends の関数から suspends 版を呼ぶときは spawn で起動する
    AnnounceLater<public>(Text:string):void =
        spawn{Announce(Text, 3.0)}
```
（型チェック済み・v44.00）

### 4. 関数の値として渡せないもの
オーバーロードされた名前（どれか決まらないため）、`Abs`や`Floor`、演算子などの組み込み関数は渡せません。`5.Double`のように呼ばずに参照する形の拡張メソッドもダメです。

関数を引数で渡したいときは、オーバーロードしていない普通の関数1つで包んであげます。

```verse
using { /Verse.org/Simulation }

# 組み込みは値にできないので、オーバーロードしない通常関数で包む（module 直下に置く）
AbsInt<public>(X:int):int = Abs(X)

# 関数を引数に取る関数
ApplyAll<public>(Xs:[]int, F(:int):int):[]int =
    for (X : Xs):
        F(X)

# 呼ぶ側の class
abs_demo<public> := class:
    Run<public>():void =
        Result := ApplyAll(array{-1, 2}, AbsInt)   # Abs をそのまま渡さず、包んだ関数を渡す
        Print("{Result.Length} 個")
```
（型チェック済み・v44.00）

### 5. 戻り値が`void`だと値は捨てられる
`F():void = 1`は正しい書き方で、最後の式の値は計算してから捨てられます。オーバーロードの片方だけ戻り値が`void`だと、呼ぶ側が結果を受け取れないまま気づかないことがあるので、戻り値の型はそろえましょう。

### 6. 演算子のオーバーロード
演算子は名前の付いた関数です。`A + B`は`operator'+'(A, B)`を、`-A`は`prefix'-'(A)`を呼びます。自作の型にこの名前の関数を定義すると、演算子が使えるようになります（UEFNのビルドではまだ確認していません）。

定義できるのは、2項の`+` `-` `*` `/`と、前置の`-`の5つだけです。比較（`=` `<>` `<`など）、複合代入（`+=`など）、`and` / `or` / `not`、前置の`+`、`?`、`()`、独自の名前は定義できません。

どれが呼ばれるかは引数の型で決まるので、`vec * int`と`int * vec`は別々に定義してください。`int`どうしの`+`のような、組み込みと同じ型の組は定義できません。優先順位や結合の順は変わりません。

`+`を定義しても`set X += Y`は使えないので、`set X = X + Y`と書いてください。等価比較は定義できませんが、全フィールドがcomparableなstructは自動で`=`で比べられます。

演算子のエフェクトは、定義した関数のものになります。`<decides>`を付けた演算子は、失敗コンテキストの中でしか使えません。また、自作の演算子は関数の呼び出しなので、フィールドの初期化式では使えません（→ [ClassInitialization](ClassInitialization.md)）。

演算子は、使う場所から見えている必要があります。公開する型に付けるなら、演算子も`<public>`にしましょう。

書く場所はモジュールの直下にしてください。クラスのメソッドや拡張メソッドとして書いた`operator'+'`は、コンパイルは通っても`A + B`からは選ばれません。引数の個数も検査されないので、前置は1個、2項は2個にします。公式ドキュメントには、この2点は今後変わる可能性があると書かれています。

```verse
using { /Verse.org/Simulation }

# 自作の型。演算子は module 直下の関数として定義する
grid<public> := struct:
    X<public>:int = 0
    Y<public>:int = 0

operator'+'<public>(A:grid, B:grid)<transacts>:grid =
    grid{X := A.X + B.X, Y := A.Y + B.Y}

prefix'-'<public>(A:grid)<transacts>:grid =
    grid{X := -A.X, Y := -A.Y}

# 呼ぶ側の class。移動の処理から Move / StepBack を呼ぶ
walker<public> := class:
    var Position:grid = grid{}

    Move<public>(Step:grid):void =
        set Position = Position + Step       # set Position += Step とは書けない

    StepBack<public>(Step:grid):void =
        set Position = Position + (-Step)
```
（型チェック済み・v44.10）

## やりがちな失敗
汎用のユーティリティに、`comparable`を受ける版と具体的な型の版を並べるとぶつかります。タプルを受ける版と、同じ要素を別々の引数で受ける版を両方用意するのも同じです。

オーバーロードした関数はコールバックとして渡せません。演算子をclassのメソッドにしても、`A + B`では呼ばれないので注意してください。

## 確認したこと
- 公式ドキュメント（Book of Verse）: このページ全体の規則。6の演算子は、UEFNのビルドでは未確認です。

## 関連
- [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)
- [InheritanceAndOverride](InheritanceAndOverride.md)
- [CompileErrorCodes](CompileErrorCodes.md)
