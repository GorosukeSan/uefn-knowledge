# false / true

> 要約: `if (Flag)`と書いたらエラーになった、というときのために、`true`と`false`の使い方を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
B:logic = true
O:?int = false          # 空の option
A:[]false = array{}     # 型としての false
```

`true`と`false`は`logic`の値です。`false`は空のoptionにも使います。型の位置に書いた`false`は、値を持たない型を表します。

## ifで調べるときは?を付ける
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

logic_demo_device := class(creative_device):
    IsEven(Value:int)<computes>:logic =
        logic:
            Mod[Value, 2] = 0

    Label(Flag:logic)<computes>:string =
        if (Flag?):
            "on"
        else:
            "off"

    OnBegin<override>()<suspends>:void =
        Print(Label(IsEven(4)))
```

`logic`をそのまま`if`の条件にすると、V3513になります。上の`Flag?`のように`X?`と書いてください。

逆に、比較の結果を値として持ちたいときは`logic{X > 0}`のように包みます。失敗する可能性がある式の成否を、そのまま値にできます。

## 反転のしかた

`not true`と書くとV3513やV3512になります。値を反転したいときは、`logic{not B?}`です。`not Flag`を値として書くことはできません。

## 数値や文字列にはなりません

`true + 1`はV3509です。`0`は`logic`にならず（V3510）、`"{true}"`のように文字列に埋め込むとV3509になります。

また、`true`と`false`は定義の名前に使えません（V3514）。

## caseで分けるとき

`case`で`logic`を分けるときは`_`を付けます。`_`なしで失敗コンテキストの外に書くと、V3512です（[case](case.md)）。

## 型としてのfalse

型の位置の`false`には、値を代入できません（V3510）。MakeSuccessの戻り値`result(t, false)`は、エラー側が値を持たないことを表しています。

## 紛らわしいところ

`option{false}`は中身ありのoptionで、`false`は中身なしです。混同しないように気をつけてください。

排他の状態が3つ以上ある場合は、`logic`を並べずに[enum](enum.md)にしましょう。

## 関連
[logic](logic.md) ／ [option](option.md) ／ [not](not.md) ／ [case](case.md) ／ [enum](enum.md)
