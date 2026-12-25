# allocates

> 要約: `var`を使う関数や`<unique>`なclassの生成で、エフェクトの指定が足りないとエラーになる。そんなときに関わってくる`<allocates>`の話です。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

ticket := class<unique><allocates>:
    Number:int = 0

# 1 つずつ区別される値の生成には allocates が要る
NewTicket()<allocates>:ticket =
    ticket{}

ticket_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        First := NewTicket()
        Second := NewTicket()
        # 中身が同じでも別のもの
        if (First <> Second):
            Print("different tickets")
```

ticketは`<unique>`が付いているので、1枚1枚が別のモノとして扱われます。FirstとSecondは中身がどちらもNumber 0ですが、`=`で比べても一致しません（[unique](unique.md)）。

このように1つずつ区別される値や、後から書き換えられる状態を持つ値を新しく作ることを表すのが`<allocates>`です。整理券や個体ごとの敵データのように、「中身が同じでも区別したい」ものを作るときに出てきます。

## 書き方
```verse
名前(引数)<allocates>:戻り値型
ticket := class<unique><allocates>:
```

関数・メソッド、class・struct・interface、関数の型に付けられます。

通常の生成関数なら`<transacts>`で大丈夫です。「新しく作るだけで、既にある状態は読み書きしない関数です」と示したい場合に`<allocates>`を使ってあげます。

## 通るもの・通らないもの
| 書いたもの | 結果 |
|---|---|
| `<allocates>`の関数で`var X:int = 0` | 通ります |
| `<allocates>`の関数で、その`var`を読む | V3512（readsがありません） |
| `<computes>`の関数で`var`の定義 | V3512（allocatesがありません） |
| `<allocates>`の関数で`set` | V3512（reads・writesがありません） |
| `class<unique><allocates>`を`<allocates>`の関数で生成 | 通ります |
| `class<unique><allocates>`を`<computes>`の関数で生成 | V3512 |
| 指定子の無いclass・struct・`class<unique>`を`<allocates>`の関数で生成 | V3512（`<transacts>`扱いになります） |
| `class<unique><computes>` | V3512（uniqueなclassの生成にはallocatesが必要です） |
| uniqueでない`class<computes>`を`<allocates>`の関数で生成 | 通ります |
| `<computes><allocates>` | 書けます |
| `<transacts>`との併用 | V3565 |

意外なのが`event(int){}`の生成で、`<allocates>`の関数ではV3512になります。eventが`<transacts>`扱いになっているためです。

ローカルの`var`を定義して、書き換えて、読む、という普通の関数には、結局`<transacts>`が必要です。`<allocates>`だけで足りるのは、作ったものをそのまま返す関数くらいです。

間違えやすいのは、`class<unique><computes>`と書いてしまうのと、`<allocates>`があれば`set`もできると考えてしまうことです。

## 関連
[effects](effects.md) ／ [unique](unique.md) ／ [writes](writes.md) ／ [transacts](transacts.md) ／ [computes](computes.md) ／ [var](var.md)
