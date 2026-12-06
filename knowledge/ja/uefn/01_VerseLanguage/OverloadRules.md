# オーバーロードの規則（区別できない型の組み合わせ）

> 要約: 「同じ値を受け取り得る」引数型どうしは同じ名前でオーバーロードできない。エフェクトだけ・名前付き引数の順序だけ・デフォルト値の有無だけの違いも不可。オーバーロードした名前は関数値として渡せない。同名の関数を増やすとき、ユーティリティに汎用的な名前を付けるときに参照する。曖昧なオーバーロードは 3518 になる（→ [CompileErrorCodes](CompileErrorCodes.md)）。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## 問題 / 背景
- int 用と rational 用、`?t` 用と logic 用のように「型が違うから大丈夫」と思って並べると曖昧エラーになる。
- タプルと複数引数、配列引数の自動変換があるため、見た目が違うシグネチャでも衝突する。
- unique なクラスは comparable のサブタイプなので、`comparable` 引数の関数と衝突する。

## 解決策
### 1. オーバーロードできない組み合わせ（公式ドキュメント）
| 組み合わせ | 理由 |
|---|---|
| int と rational | int は rational のサブタイプ |
| `?t` と logic | どちらも `false` を受け取る |
| `[]t` と `[k]v`、関数型と配列 / map | 同じ値を受け取り得る |
| interface と任意の class | サブクラスがその interface を実装し得る |
| 親子関係にあるクラス | 子の値は親の値でもある |
| `void` と何でも | `void` は何でも受け取る |
| 空タプルと配列、`tuple(a)` と `[int]a`、`tuple(int)` と `?int` | 値の表現が重なる |
| `F(P:tuple(int,int))` と `F(X:int, Y:int)` と `F(:[]int)` | タプル↔引数↔配列の自動変換 |
| `comparable` と unique なクラス / int | unique 型・int は comparable のサブタイプ |
| 範囲が重なる refinement 型どうし | 同じ値を受け取り得る（重ならなければ可） |
- エフェクトだけが違う、名前付き引数の順序だけが違う、デフォルト値の有無だけが違う場合も不可。関数と同じ名前の値も不可。
- unique でない通常のクラスは comparable と重ならないので、`comparable` 引数とオーバーロードできる。

### 2. サブクラスで同名メソッドを足すとき（公式ドキュメント）
親にあるメソッド名をサブクラスで定義するなら、親の全オーバーロードと区別できる引数型にするか、`<override>` でちょうど1つを上書きする。親が `F(:base_t)` を持つとき、子の型 `derived_t` で `F(:derived_t)` を足すと曖昧でエラー。

### 3. `<suspends>` 版と非 suspends 版（公式ドキュメント）
引数型が違えば同じ名前で持てる。ただし非 suspends の関数から suspends 版を直接呼ぶとエラー。`spawn{}` で起動するか、呼び出し側を `<suspends>` にする。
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

### 4. 関数値として渡せないもの（公式ドキュメント）
- オーバーロードされた名前（どれか決まらない）、組み込み関数（`Abs`、`Floor`、演算子など）、拡張メソッド（`5.Double` のように呼ばずに参照）。
- 関数を引数で渡したいときは、オーバーロードしない1つだけの通常関数で包む。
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

### 5. 戻り値 `void` は値を捨てる
`F():void = 1` は正しく、最後の式の値は計算されてから捨てられる（公式ドキュメント）。オーバーロードの片方だけ戻り値が `void` だと、呼び出し側が結果を受け取れないまま気づかないことがある。オーバーロードの戻り値型は揃える。

## アンチパターン
- 汎用ユーティリティに `comparable` 引数版と具体型版を並べる。
- タプルを受ける版と、同じ要素を個別引数で受ける版を両方用意する。
- オーバーロードした関数をコールバックとして渡そうとする。

## 関連
- [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)
- [InheritanceAndOverride](InheritanceAndOverride.md)
- [CompileErrorCodes](CompileErrorCodes.md)
