# enum

> 要約: ドアの状態や方角のように、決まった中の1つを扱いたいときに使う`enum`と、`case`でエラーになる理由を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
door_state := enum{Closed, Open}
direction := enum:
    North
    South
event_kind := enum<open>{Start, Stop}     # 公開後に値を足せる
```

`enum`は、名前を並べて、そのどれか1つを値に持つ型です。定義できるのはモジュール直下だけで、関数の中に書くとV3502になります。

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

## caseで全部の値を書くと

何も付けないclosedのenumは、`case`で全部の値を書けば`_`がいりません。書き足りないとV3512になります（`<decides>`の中なら通ります）。全部書いたうえで`_`を足すと、警告V2302が出ます。

一方`enum<open>`は、全部の値を書いても`_`か`<decides>`が必要です。公開後に値を足せる型なので、知らない値が来たときの行き先がいるというわけです。

## 数値としては使えません

enumに数値は割り当てられず、`enum{A = 1}`はV3546になります。`int`として使うこともできません（V3510）。

`=`と`<>`での比較はできますが、大小比較はV3509です。mapのキーには使えます。

## 定義するときの注意

同じ名前を2回並べるとV3532になります。値の無い`enum{}`は定義できます。

予約語や外の名前とぶつかる列挙子は、`enum{(direction:)Start, B}`のように修飾して定義できます。

## 確認したこと
- 確認済み（v44.10）: `case`の値、enumをmapのキーにする使い方、`Find`が使えること。

## 関連
[case](case.md) ／ [open_closed](open_closed.md) ／ [comparable](comparable.md) ／ [false_true](false_true.md) ／ [ControlFlowPitfalls](../uefn/01_VerseLanguage/ControlFlowPitfalls.md)
