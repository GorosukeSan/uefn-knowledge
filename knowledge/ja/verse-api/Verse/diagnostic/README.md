# diagnostic

> 要約: ログに出すためだけの文です。どんな値でも[ToDiagnostic](../Verse/ToDiagnostic.md)で作れますが、中身をコードから読むことはできません。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
自作のクラスや`enum`のように、`ToString`が無い型の値を、調べものでとりあえず出したいときに使います。`+`で`string`とつなぐと、見出しを付けられます。つないだ結果も`diagnostic`なので、そのまま`Print`へ渡します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

door_state := enum:
    Closed
    Open

DumpDoor(State:door_state, Users:[]agent):void =
    Print("door: " + ToDiagnostic(State) + " users: " + ToDiagnostic(Users.Length))
```

文の形は予告なく変わる決まりです。ログの文を頼りに処理を分けたり、UIに出したりする用途には向きません。

## 宣言
```verse
@predicts_compatible
# An opaque diagnostic message that only shows up in diagnostic logs. The format of the diagnostic may change at any time without warning and may not be inspected by Verse code.
diagnostic<native><public> := class<computes><epic_internal>:
```
