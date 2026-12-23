# constructor

> 要約: classを作るときに条件を確かめたい、作り方を関数にまとめたい、というときに使う`<constructor>`の書き方とエラーを紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
MakeItem<constructor>(Value:int)<transacts> := item:
    X := Value
```

`<constructor>`は、classのインスタンスを作る関数に付ける指定子です。関数の本体は、アーキタイプ（`item:`の下にフィールドを並べる形）で書きます。

検証してから生成したり、別のコンストラクタに任せたり（委譲）できます。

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

## 書けるもの、書けないもの

| 書いたもの | 結果 |
|---|---|
| 戻り値型を書く（`Make<constructor>(V):item = item{...}`） | V3542 |
| 本体がアーキタイプでない（先に`Print`を呼ぶなど） | V3572 |
| `<suspends>` | V3604 |
| `<decides>` | 書けます。`if (O := Make[1])`と呼びます |
| 外で`Make<constructor>(1)`と呼ぶ | V3627（この呼び方はアーキタイプ内の委譲だけ） |
| 引数の型が違うオーバーロード | 通ります |
| 委譲の後にフィールドを書く | V3690（先に書きます） |

## 委譲するときはフィールドが先

子classから親のコンストラクタへ委譲するときは、自分のフィールドを先に書きます。

先に書いたフィールドは、委譲先の値で上書きされません。くわしくは[クラスの初期化](../uefn/01_VerseLanguage/ClassInitialization.md)にまとめています。

## よくある間違い

つい普通の関数と同じように戻り値型を書いてしまうと、V3542になります。もう1つは`<decides>`のコンストラクタを丸かっこで呼んでしまうパターンで、こちらはV3511です。

## 確認したこと
- 片側だけ確認: 委譲の前に書いたフィールドが、委譲先の値で上書きされないこと。

## 関連
[archetype](archetype.md) ／ [decides](decides.md) ／ [final](final.md) ／ [class](class.md) ／ [クラスの初期化](../uefn/01_VerseLanguage/ClassInitialization.md)
