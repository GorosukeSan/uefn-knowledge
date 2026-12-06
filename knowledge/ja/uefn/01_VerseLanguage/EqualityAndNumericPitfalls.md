# 比較・数値・文字列の落とし穴（コンパイルは通るが常に失敗する式）

> 要約: 型の違う値どうしの `=` はコンパイルが通り、実行時に必ず失敗する（int と float、option と中身、別の enum 型）。暗黙の型変換は無く、整数の `/` は失敗し得て rational を返す。string は UTF-8 のバイト列で Length はバイト数。条件が「なぜか常に偽」になるとき、数値・文字列を扱うときに参照する。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## 問題 / 背景
- 比較の型が合っていなくてもエラーにならず、条件が黙って不成立になる。
- int と float が混ざる計算・代入はほとんどエラーになるが、`*` だけは混在できるので気づきにくい。
- 日本語の文字数を `Length` で数えると約3倍になる。

## 解決策
### 1. 常に失敗する比較（公式ドキュメント）
| 式 | 結果 | 正しい書き方 |
|---|---|---|
| `0 = 0.0`（int と float） | 常に失敗 | 型を揃える（`I * 1.0 = F`） |
| `"5" = 5` | 常に失敗 | 文字列化または数値化してから比べる |
| `Opt = 42`（`Opt:?int`） | 常に失敗 | `Opt? = 42` |
| 別の enum 型の値どうし | 常に不一致 | 同じ enum 型で比べる |
- 失敗するだけなので、if の else に流れる・for で要素が消えるという形で現れる。比較の左右の型を必ず確認する。

option と中身を比べる場合・自作クラスを同一性で比べる場合:
```verse
using { /Verse.org/Simulation }

# 同一性で比べたい自作クラスには <unique> を付ける
squad<public> := class<unique>:
    Size<public>:int = 4

# リーダーと現在の分隊を持つ class。判定したい処理から Check を呼ぶ
squad_tracker<public> := class:
    var Leader:?int = false
    var Current:?squad = false

    IsLeader<public>(ID:int)<decides><transacts>:void =
        Leader? = ID      # Leader = ID（option と中身）と書くと常に失敗する

    IsCurrentSquad<public>(Candidate:squad)<decides><transacts>:void =
        Current? = Candidate

    # 呼んだ側: 両方成功したときだけ本体を実行する
    Check<public>(ID:int, Candidate:squad):void =
        if (IsLeader[ID], IsCurrentSquad[Candidate]):
            Print("リーダーの分隊")
```
（型チェック済み・v44.00）

### 2. 比較は成功すると左辺を返す（公式ドキュメント）
- `X > 0` は成功時に X を返す。`Check(X:int)<decides>:int = X > 0` のように検証と返却を1行で書ける。`0 <= X` と書くと返るのは 0。
- `0 <= V <= 100` は「両方を満たすか」を調べる専用の構文で、範囲チェックに `and` は要らない。

### 3. 数値の変換と演算（公式ドキュメント）
- 暗黙の変換は無い。int → float は `I * 1.0`。`5 * 2.0` は float になるが `5 + 2.0` はエラー。
- float → int の `Floor` / `Ceil` / `Round` / `Int` は NaN・Inf で失敗するので `Floor[F]`（失敗コンテキストか `or` が必要）。
- int どうしの `/` は 0 除算で失敗し、成功時の型は `rational`（int に代入できない）。int に戻すには rational 版の `Floor(Q)` / `Ceil(Q)`（失敗しないので丸括弧）。`Floor` は負の方向へ丸める（`Floor(-5/2)` は -3）。`set X /= 2` は int では使えない。
- float の 0 除算は失敗せず Inf。`Sqrt(-1.0)` は NaN、`ArcSin(2.0)` は範囲内にクランプされる。入力の検証は `X.IsFinite[]`。
- Verse の NaN は `NaN = NaN` が成功する（map のキーにするため）。
```verse
# 断片
if (Q := Total / Count):        # Count = 0 なら失敗
    PerPlayer:int = Floor(Q)    # rational → int
```

### 4. int の範囲は実行環境で違う（公式ドキュメント）
Verse VM の int は任意精度だが、BPVM（現行 UEFN 系）は 64 ビットで、オーバーフローは実行時エラー。64 ビットを超える int は文字列補間も永続化もできない（→ [PersistableTypeRules](PersistableTypeRules.md)）。累積値は 64 ビットの範囲に収める。
```verse
# 断片
AddScore(Current:int, Delta:int):int = Max(0, Min(Current + Delta, 1000000000))
```

2〜4 をまとめた例:
```verse
using { /Verse.org/Simulation }

# スコアを集計する class。ラウンドを終える処理から Summarize を呼ぶ
score_math<public> := class:
    MaxScore<public>:int = 1000000000

    # 累積値は 64 ビットの範囲に収める
    AddScore<public>(Current:int, Delta:int):int =
        Max(0, Min(Current + Delta, MaxScore))

    # 範囲を確かめてから返す。範囲チェックに and は要らない
    ValidPercent<public>(X:int)<decides><transacts>:int =
        0 <= X <= 100
        X

    # int どうしの / は 0 除算で失敗し、成功時は rational。Floor(Q) で int に戻す
    Average<public>(Total:int, Count:int):int =
        if (Q := Total / Count):
            Floor(Q)
        else:
            0

    # float → int は失敗しうるので [] で呼び、or で既定値を付ける
    ToWhole<public>(Value:float):int =
        Floor[Value] or 0

    # 呼んだ側
    Summarize<public>(Total:int, Count:int, Ratio:float, Goal:float):void =
        PerPlayer := Average(Total, Count)
        Percent := ToWhole(Ratio * 100.0)   # <transacts> の無い関数は条件や or の左の外で呼ぶ
        Shown := ValidPercent[Percent] or 0
        # int と float を = で比べない。I * 1.0 で型をそろえる
        if (PerPlayer * 1.0 = Goal):
            Print("目標ちょうど")
        Print("平均 {PerPlayer} / {Shown}%")
```
（型チェック済み・v44.00）

### 5. string は UTF-8 のバイト列（公式ドキュメント）
- `string` は `[]char` の別名で、`char` は1バイト。`Length` はバイト数（日本語1文字は通常3バイト）。文字数制限・切り詰め・パディングを Length で書くと日本語で壊れる。
- 比較はバイト単位の完全一致（大文字小文字を区別し、Unicode の正規化はしない）。
- 文字列リテラル中の `{` `}` は補間なので `\{` `\}`。リテラル中の `<# ... #>` はコメントとして**取り除かれる**。
- 補間できるのは `ToString` がスコープにある型だけ（int / float / char / string）。独自の型は `ToString(X:my_type):string` を用意する。`ToDiagnostic()` は出力形式が安定しないので、ユーザー向けの表示に使わない。

### 6. 型が勝手に広がる（公式ドキュメント）
- if の分岐・配列の要素・`A? or B` の左右の型が無関係だと、共通の上位型（`comparable` か `any`）に推論される。`any` になると比較・map のキー・キャストができず元に戻せない。後でメンバーアクセスのエラーが出たら推論型を疑い、変数に型注釈を付ける。
- 汎用処理は `X:any` ではなく `X:t where t:type` で型を保つ。
- 型エイリアス（`player_id := int`）は新しい型を作らない。ID の取り違えは型で防げない。
- `void` 型の引数に値を渡すときは型名 `void` ではなく値 `false`（または `()`）を渡す。型名を渡すと「`true` 型を期待したが互換性のない `true` 型」という分かりにくいエラーになる。

### 7. 比較できない型は `=` も map のキーも使えない（ビルドで確認（v43.00））
- アセット定義（キャラクター定義など）の型や、`chair_device` のような標準デバイスは `comparable` ではない。`=` で比べる、map のキーにする、`Find` に渡す、のいずれも型エラーになる。
- 対処: 種類を表す値（enum・id 用の小さな構造体・クラス参照）を定義側のデータに持たせてそれで比べる。デバイスのように手がかりが無い型は、位置など比較できる別の値で識別する。文字列で種類を比べる形は最後の手段にする（設計の見直し候補）。
- 自作クラスは `<unique>` を付けると同一性で比較できる（公式ドキュメント。→ [InheritanceAndOverride](InheritanceAndOverride.md)）。標準の型には付けられない。
- 整数どうしの `/` の結果は `rational` で int に代入できない。小数表示の自作フォーマッタなどでは `Quotient[]` / `Mod[]` を使う（→ [FailableIdioms](FailableIdioms.md)）。

## アンチパターン
- int のカウンタと float のしきい値を `=` で比べる。
- option の変数を中身の値と直接比べる。
- 文字列の `Length` を文字数として扱う。

## 関連
- [PersistableTypeRules](PersistableTypeRules.md)
- [InheritanceAndOverride](InheritanceAndOverride.md)
- [FailableIdioms](FailableIdioms.md)
