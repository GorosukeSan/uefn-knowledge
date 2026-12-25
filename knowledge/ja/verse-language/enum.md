# enum

> 要約: ドアの状態や方角のように、決まった中の1つを扱いたいときに使う`enum`と、`case`でエラーになる理由を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
door_state := enum{Closed, Open}
direction := enum:
    North
    South
event_kind := enum<open>{Start, Stop}     # 公開後に値を足せる
```

`enum`は、名前を並べて、そのどれか1つを値に持つ型です。定義できるのはモジュール直下だけで、関数やclassの中に書くとV3502になります。`e(t:type) := enum{A}`のように型を受け取る形にもできません（V3502）。

値は`型名.名前`の形で、`direction.North`のように書きます。`North`だけではV3506です。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

door_state := enum:
    Closed
    Opening
    Open

enum_demo_device := class(creative_device):
    # closed enum は全部の値を書けば _ が不要
    StateName(State:door_state):string =
        case (State):
            door_state.Closed => "closed"
            door_state.Opening => "opening"
            door_state.Open => "open"

    OnBegin<override>()<suspends>:void =
        Print(StateName(door_state.Opening))
```

ドアの状態を、表示用の文字列に変えています。enumは文字列に直接埋め込めない（V3509）ので、このように表示名を返す関数を作ってあげましょう。

この関数を`ToString(State:door_state):string`という名前でモジュール直下に置くと、`"{State}"`とそのまま埋め込めるようになります。

## caseで全部の値を書くと

何も付けないenum（closed）は、`case`で全部の値を書けば`_`がいりません。書き足りないとV3512になります（`<decides>`の中なら通ります）。全部書いたうえで`_`を足すと、警告V2302が出ます。

一方`enum<open>`は、全部の値を書いても`_`か`<decides>`が必要です。公開後に値を足せる型なので、知らない値が来たときの処理が必要というわけです。

## 数値としては使えません

enumに数値は割り当てられず、`enum{A = 1}`はV3546になります。`int`として使うこともできません。`int`の変数や引数に入れるとV3509、`int`を返す関数の戻り値にするとV3510です。

`=`と`<>`での比較はできますが、大小比較はV3509です。mapのキーや、配列の`Find`には使えます。別のenumどうしの`=`は、コンパイルは通りますが必ず失敗します。型の書き間違いに気づきにくいので注意してください。

`for (X : direction)`のように、全部の値を順番に取り出すこともできません（V3524）。必要な場合は、自分で配列を用意します。

```verse
AllDirections:[]direction = array{direction.North, direction.South}
```

## 定義するときの注意

同じ名前を2回並べるとV3532になります。値の無い`enum{}`は定義できます。

値の名前は、外側にある関数や定数、モジュールの名前と同じだとV3532になります。その場合や、予約語を使いたい場合は、`enum{(direction:)Start, B}`のように、前に`(型名:)`を付けて定義できます。使う側は`direction.Start`のままで大丈夫です。別のenumどうしなら、同じ名前の値があってもぶつかりません。

付けられる指定子は`<open>`、`<closed>`、`<persistable>`です。`<open>`と`<closed>`を両方書くとV3604、`<castable>`、`<unique>`、`<concrete>`はV3596になります。

## 関連
[case](case.md) ／ [open_closed](open_closed.md) ／ [comparable](comparable.md) ／ [false_true](false_true.md) ／ [制御構文の落とし穴](../uefn/01_VerseLanguage/ControlFlowPitfalls.md)
