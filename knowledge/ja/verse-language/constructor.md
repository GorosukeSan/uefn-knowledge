# constructor

> 要約: classを作るときに条件を確かめたい、作り方を関数にまとめたい、というときに使う`<constructor>`の書き方とエラーを紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
MakeItem<constructor>(Value:int)<transacts> := item:
    X := Value
```

`<constructor>`は、classのインスタンスを作る関数に付ける指定子です。関数の本体は、アーキタイプ（`item:`の下にフィールドを並べる形）で書きます。

値を確かめてから生成したり、別のコンストラクタに任せたり（委譲）できます。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

seat_ticket := class:
    Seat:int

# 条件を満たさないと生成そのものが失敗する
MakeSeatTicket<constructor>(Seat:int)<transacts><decides> := seat_ticket:
    Seat := block:
        Seat >= 1
        Seat

constructor_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        if (Ticket := MakeSeatTicket[3]):
            Print("seat {Ticket.Seat}")
```

MakeSeatTicketは、席番号が1以上のときだけチケットを作る関数です。`<decides>`を付けてあるので、条件を満たさないと生成そのものが失敗します。

呼ぶ側は`MakeSeatTicket[3]`のように角かっこを使って、`if`の中で受け取ります。おかしな番号のチケットが出来上がってしまうことがなくなります。

## 付けられる場所

付けられるのは、モジュール直下の関数だけです。classのメソッドに付けるとV3604になります。

作れるのはclassだけです。

| 作る物 | 結果 |
|---|---|
| class | 作れます |
| 型を受け取るclass（`MakeBox<constructor>(V:t where t:type)<transacts> := box(t):`） | 作れます。`MakeBox(1)`で`box(int)`になります |
| `<abstract>`なclass | V3571 |
| struct、interface | V3502 |

## 書けるもの、書けないもの

| 書いたもの | 結果 |
|---|---|
| 戻り値型を書く（`Make<constructor>(V):item = item{...}`） | V3542 |
| 本体がアーキタイプでない（先に`Print`を呼ぶなど） | V3572 |
| `<suspends>` | V3604 |
| `<decides>` | 書けます。`if (O := Make[1])`と呼びます |
| 外で`Make<constructor>(1)`と呼ぶ | V3627（この呼び方はアーキタイプ内の委譲だけ） |
| 引数の型が違うオーバーロード、名前付き引数`(?Value:int = 3)` | 通ります |
| デフォルト値の無いフィールドを書き忘れる | V3600 |
| 本体で`Self`を使う | V3548 |
| フィールドのデフォルト値`Item:item = MakeItem()` | V3582 |
| エフェクトを書かないコンストラクタを`<transacts>`の関数から呼ぶ | V3512 |

最後の行は見落としやすいところです。エフェクトを書いていないコンストラクタは、普通の関数と同じで、ロールバックできない処理として扱われます。`if`の条件や`<transacts>`の関数からも呼べるように、`<transacts>`を付けておきましょう。

## 実行される順番
本体は、上から書いた順に実行されます。宣言した順ではありません。複数のフィールドで使う値は`let:`、途中で処理をしたい場合は`block:`を書けます。

```verse
rect := class:
    Width:int
    Area:int

MakeSquare<constructor>(Side:int)<transacts><decides> := rect:
    block:
        Side > 0           # 1. 先に条件を確かめる
    let:
        Size := Side * 10  # 2. 使い回す値
    Width := Size          # 3. フィールド
    Area := Size * Size
```

途中で失敗すると、それまでに書き換えた物も元に戻ります。classの側に書いた`block:`は、この本体が終わった後に実行されます。ただ、次の委譲を使う場合は、子classの`block:`が親のコンストラクタの前と後のどちらで実行されるかが、実行環境によって変わります。順番に依存する処理は書かないでください。

## 委譲するときはフィールドが先

子classから親のコンストラクタへ委譲するときは、自分のフィールドを先に書きます。

```verse
square := class(rect):
    Name:string

MakeNamedSquare<constructor>(Side:int, Name:string)<transacts><decides> := square:
    Name := Name
    MakeSquare<constructor>[Side]
```

| 書いたもの | 結果 |
|---|---|
| 委譲の後にフィールドを書く | V3690 |
| 委譲の後に`block:`を書く | 通ります。委譲が終わった後に実行されます |
| 1つのアーキタイプの中で2回委譲する | V3631 |
| 同じclassの別のコンストラクタ、1つ上の親のコンストラクタ | 委譲できます |
| 2つ上の親や、関係の無いclassのコンストラクタ | V3635 |
| `<decides>`のコンストラクタに委譲する | `MakeSquare<constructor>[Side]`と角かっこで書きます |
| `<constructor>`の付いていない関数に委譲する | V3627 |

先に書いたフィールドは、委譲先の値で上書きされません。くわしくは[クラスの初期化](../uefn/01_VerseLanguage/ClassInitialization.md)にまとめています。

## よくある間違い

つい普通の関数と同じように戻り値型を書いてしまうと、V3542になります。もう1つは`<decides>`のコンストラクタを丸かっこで呼んでしまうパターンで、こちらはV3511です。

## 関連
[archetype](archetype.md) ／ [decides](decides.md) ／ [final](final.md) ／ [class](class.md) ／ [クラスの初期化](../uefn/01_VerseLanguage/ClassInitialization.md)
