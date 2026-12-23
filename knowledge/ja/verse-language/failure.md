# 失敗・decides・ロールバック

> 要約: 途中で条件を満たさなかったのに書き換えた値はどうなるのか、V3512はなぜ出るのか、という失敗の仕組みを紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
F(X:int)<computes><decides>:int = ...      # 失敗しうる関数
if (Y := F[X]):                            # 呼び出しは角かっこ
```

Verseの式は、値を返すか、失敗するかのどちらかです。失敗する可能性がある式は、失敗コンテキストと呼ばれる場所でだけ書けます。`<decides>`の関数は角かっこで呼びます。

失敗すると、その中で行ったvarへの書き込みは巻き戻ります。

## 途中で失敗したら全部戻る
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

inventory := class:
    var Gold:int = 150
    var Items:[]string = array{}

    # 途中で失敗したら全部戻る
    Buy(Price:int, Item:string)<transacts><decides>:void =
        set Items += array{Item}
        set Gold -= Price
        Gold >= 0

failure_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Bag := inventory{}
        if (Bag.Buy[100, "sword"]):
            Print("bought")
        if (not Bag.Buy[100, "shield"]):
            Print("gold={Bag.Gold} items={Bag.Items.Length}")
```

100ゴールドの買い物をする処理です。Buyは、先にアイテムを追加してゴールドを引き、最後に`Gold >= 0`を確認しています。

所持金は150なので、剣は買えます。盾はお金が足りずに失敗するため、追加したアイテムも引いたゴールドも元に戻ります。「お金だけ減った」という状態にならないので、戻す処理を自分で書く必要がありません。

## 失敗する式を書ける場所
| 場所 | 失敗する可能性がある式 |
|---|---|
| `if (...)`の条件（`if:`形式も） | 書けます（1つ以上必須。無いとV3513） |
| `X or Y`の左 | 書けます（右は外側の扱い） |
| `not X`、`logic{}`、`option{}`、`and`の両辺 | 書けます |
| `for (...)`の括弧 | 書けます（失敗した要素は飛ばします） |
| `<decides>`の関数の本体、`if`の条件の中の`block{}` | 書けます |
| `for` / `loop`の本体、`case`の腕 | 書けません（V3512） |
| `defer`・`spawn:`の本体、フィールドの既定値、classの`block:` | 書けません（V3512） |
| 失敗コンテキスト外の引数`H(A[0])` | 書けません（V3512） |

`<decides>`の関数を`F(X)`と丸かっこで呼ぶとV3511です。失敗コンテキストの外で`F[X]`、`A[I]`、`M[K]`、`X > 1`、`X?`を書くと、V3512になります。

## そのほかのエラー

`if (true)`や`if (set N = 1)`はV3513です。`<suspends>`と`<decides>`は併用できません（V3656）。

`set X = A[5]`のように、右辺に失敗する可能性がある式は書けません（V3502）。先に束縛してあげましょう。

`if`の条件の中では`return`も使えません（V3535）。

## 何が戻って、何が戻らないのか

戻るのは、ローカルのvar、classのvarフィールド、配列の要素と追加、mapの追加と更新、varに入れたオブジェクトの差し替えです。呼び出しが何段深くても、失敗すれば途中の書き込みは全部戻ります。

一方、経過した時間とログへの出力は戻りません。失敗した条件の中の出力には、`(Rolling Back)`が付くことがあります。

Scene Graphの移動やcomponentの追加のような、ネイティブの書き込みが戻るかどうかは、UEFNではまだ確認していません。

## 戻る範囲に注意

戻るのは、その失敗コンテキストの分だけです。内側の`if`が失敗しても、外側で成功した書き込みは残ります。まとめて戻したい場合は、1つの条件に並べるか、`<decides>`の関数にします。

`not`の中の書き込みは、中が成功しても失敗しても残りません。`for`の括弧の中の書き込みは要素ごとに戻るので、フィルタで`set N += 1`して調べた数を数えようとしても、成功した要素の数しか残りません。

## 実行時エラーは失敗ではありません

`Err()`や大きすぎる値の変換のような実行時エラーは、失敗とは別のものです。`if`の中で起きても`else`に行かず、そこで止まります。

## ifから呼べないとき

`<decides>`だけを付けた関数はno_rollbackのままなので、`if`から呼べません（V3512）。`<computes>`、`<reads>`、`<transacts>`のどれかを一緒に書いてあげましょう（[effects](effects.md)）。

失敗コンテキストでは、指定子の無い関数、`spawn`、`<suspends>`の関数も呼べません。先に外で呼んで結果を受けてから、条件で調べます。

UEFNのPrintは`<transacts>`なので、`if`の条件に書けます。

## 確認したこと
- 確認済み（v44.00）: `if (set O.N = 5, 1 > 2) {}`の後の値は元のままで、配列・mapへの追加も残らないこと。条件の中の`block`の`set`も戻ること。
- 確認済み（v44.00）: 実行時エラーは`if`の中でも`else`に行かず止まること。
- 片側だけ確認: 失敗した条件の中の出力に`(Rolling Back)`が付くこと。
- 未検証: Scene Graphの移動やcomponentの追加などの書き込みが戻るかどうか。

## 関連
[decides](decides.md) ／ [if](if.md) ／ [logic](logic.md) ／ [option](option.md) ／ [effects](effects.md) ／ [FailableRollback](../uefn/01_VerseLanguage/FailableRollback.md) ／ [FailableIdioms](../uefn/01_VerseLanguage/FailableIdioms.md)
