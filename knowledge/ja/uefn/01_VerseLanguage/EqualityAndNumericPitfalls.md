# 比較・数値・文字列の落とし穴（コンパイルは通るが常に失敗する式）

> 要約: ifの条件が「なぜかいつも偽になる」ときや、数値と文字列の扱いでハマったときのページです。型の違う値を`=`で比べてもコンパイルは通ってしまい、実行するとほぼ必ず失敗します（例外は節1）。整数の`/`や、stringのLengthがバイト数になることも紹介します。
> 対象: UEFN v43.00（1 の例外は v44.10）

## コンパイルは通ってしまう
比較の左右で型が合っていなくてもエラーにはならず、条件が成り立たなくなるだけです。intとfloatが混ざる計算や代入はほとんどエラーになりますが、`*`だけは混ぜられるので気づきにくいです。日本語の文字数を`Length`で数えると、約3倍になってしまいます。

### 1. いつも失敗する比較
| 式 | 結果 | 正しい書き方 |
|---|---|---|
| `0 = 0.0`（intとfloat） | 常に失敗 | 型を揃える（`I * 1.0 = F`） |
| `"5" = 5` | 常に失敗 | 文字列か数値に変換してから比べる |
| `Opt = 42`（`Opt:?int`） | 常に失敗 | `Opt? = 42` |
| 別のenum型の値どうし | 常に不一致 | 同じenum型で比べる |

失敗するだけなので、ifのelseに流れる、forで要素が消える、といった形で現れます。比較するときは、左右の型を必ず確認してください。

ただし、型が違っても成功する組み合わせもあります。整数になったrationalとint（`4 / 2 = 2`）、tupleと同じ中身の配列（`(1, 2) = array{1, 2}`）、stringとcharの配列は等しくなります。要素の型が違う空の配列、空のoption、空のmapどうしも成功します（空のoptionは`false`とも等しいです）。

逆に、中身が同じでも入れた順番が違うmapは失敗します。一覧は[comparison](../../verse-language/comparison.md)、rationalの大小は[rational](../../verse-language/rational.md)にまとめています。

optionと中身を比べる場合と、自作クラスを「同じインスタンスか」で比べる場合は、こう書きます。

```verse
using { /Verse.org/Simulation }

# 同じインスタンスかどうかで比べたい自作クラスには <unique> を付ける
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

### 2. 比較は成功すると左辺を返す
`X > 0`は、成功するとXを返します。そのため`Check(X:int)<decides>:int = X > 0`のように、確認して返すところまで1行で書けます。`0 <= X`と書いた場合に返るのは0なので、順番には気を付けてください。

`0 <= V <= 100`は「両方を満たすか」を調べる専用の書き方です。範囲チェックに`and`は要りません。

### 3. 数値の変換と演算
暗黙の型変換はありません。intをfloatにしたいときは`I * 1.0`にします。`5 * 2.0`はfloatになりますが、`5 + 2.0`はエラーです。

floatからintにする`Floor` / `Ceil` / `Round` / `Int`は、NaNやInfだと失敗します。そのため`Floor[F]`のように書き、失敗コンテキストか`or`を用意してあげます。

intどうしの`/`は0で割ると失敗し、成功したときの型は`rational`なので、そのままintには代入できません。intに戻すには、rational版の`Floor(Q)`や`Ceil(Q)`を使います（失敗しないので丸括弧です）。`Floor`は負の方向へ丸めるので、`Floor(-5/2)`は-3になります。また、`set X /= 2`はintでは使えません。

floatを0で割っても失敗はせず、Infになります。`Sqrt(-1.0)`はNaN、`ArcSin(2.0)`は引数を範囲内の値に直して計算されます。入力をチェックしたいときは`X.IsFinite[]`を使いましょう。VerseのNaNは、mapのキーにできるように`NaN = NaN`が成功します。

```verse
if (Q := Total / Count):        # Count = 0 なら失敗
    PerPlayer:int = Floor(Q)    # rational → int
```

### 4. 実行環境によるintの範囲の違い
BPVM（Verse VMを使わない場合の実行環境）のintは64ビットで、計算があふれた時点で実行時エラーになります。VerseVMのintは任意精度なので、計算では止まりません（v44.00のセッション）。ただし、64ビットを超えた値を文字列にしたり`Mod`に渡したりすると、そこで実行時エラーになります（[verse-language/int](../../verse-language/int.md)）。

64ビットを超えるintは永続化もできないので（→ [persistable型の要件とスキーマ変更の規則](PersistableTypeRules.md)）、累積していく値は64ビットの範囲に収めてください。どちらのVMで動いているかの見分け方は、[「Verse VMを使用」の切り替えと、どちらのVMで動いたかの確かめ方](../05_Tooling_AIWorkflow/UseVerseVmOption.md)にあります。

```verse
AddScore(Current:int, Delta:int):int = Max(0, Min(Current + Delta, 1000000000))
```

2〜4をまとめた例がこちらです。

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

    # float → int は失敗する可能性があるので [] で呼び、or でデフォルト値を付ける
    ToWhole<public>(Value:float):int =
        Floor[Value] or 0

    # 呼ぶ側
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

### 5. stringはUTF-8のバイト列
`string`は`[]char`の別名で、`char`は1バイトです。つまり`Length`はバイト数で、日本語1文字は通常3バイトになります。文字数の制限や切り詰め、パディングをLengthで書くと、日本語で壊れてしまいます。

比較はバイト単位の完全一致です。大文字と小文字は区別されて、Unicodeの正規化もされません。

文字列の中の`{` `}`は補間になるので、そのまま出したいときは`\{` `\}`と書きます。文字列の中の`<# ... #>`はコメントとして取り除かれます。

補間できるのは、`ToString`が使える型（int、float、char、string）だけです。独自の型は`ToString(X:my_type):string`を用意してあげましょう。`ToDiagnostic()`は出力の形が安定しないので、ユーザーに見せる表示には使わないでください。

### 6. 型が勝手に広がる
ifの分岐や配列の要素、`A? or B`の左右の型に関係がないと、共通の上位型（`comparable`か`any`）に推論されます。`any`になると比較もmapのキーもキャストもできず、元の型に戻せません。後からメンバーアクセスのエラーが出たら推論された型を疑って、変数に型注釈を付けてみましょう。

汎用の処理を書くときは、`X:any`ではなく`X:t where t:type`で型を保ちます。型エイリアス（`player_id := int`）は新しい型を作らないので、IDの取り違えは型では防げません。

`void`型の引数に値を渡すときは、型名の`void`ではなく、値の`false`（または`()`）を渡します。型名を渡すと「`true`型を期待したが互換性のない`true`型」という、分かりにくいエラーになります。

### 7. 比較できない型は`=`もmapのキーも使えない
キャラクター定義のようなアセット定義の型や、`chair_device`のような標準デバイスは`comparable`ではありません。`=`で比べる、mapのキーにする、`Find`に渡す、のどれも型エラーになります。

この場合は、種類を表す値（enum、id用の小さな構造体、クラス参照）を定義側のデータに持たせて、それを比べます。デバイスのように手がかりが無い型は、位置などの比較できる別の値で見分けてください。文字列で種類を比べるのは最後の手段で、そうなったら設計を見直した方がいいかもしれません。

自作クラスは`<unique>`を付けると、同じインスタンスかどうかで比べられます（→ [継承・override・super・シャドーイングの規則](InheritanceAndOverride.md)）。標準の型には付けられません。

整数どうしの`/`の結果は`rational`でintに代入できないので、小数表示の自作フォーマッタなどでは`Quotient[]`や`Mod[]`を使ってください（→ [失敗する可能性がある式の定番の書き方](FailableIdioms.md)）。

## やりがちな失敗
intのカウンタとfloatのしきい値を`=`で比べる、optionの変数を中身の値と直接比べる、文字列の`Length`を文字数として扱う。この3つはエラーが出ないので、特に気を付けてください。

## 関連
- [persistable型の要件とスキーマ変更の規則](PersistableTypeRules.md)
- [継承・override・super・シャドーイングの規則](InheritanceAndOverride.md)
- [失敗する可能性がある式の定番の書き方](FailableIdioms.md)
