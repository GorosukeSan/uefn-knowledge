# Simulation.GetSession

> 要約: 今のセッションを返します。`weak_map(session, …)`のキーにして、どこからでも読める値を1つ持つために使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation`

## 使い方
モジュール直下の`var`には、`weak_map`しか置けません。そこで、セッションをキーにして値を1つだけ入れます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

var RoundCounts:weak_map(session, int) = map{}

GetRoundCount()<transacts>:int =
    if (Count := RoundCounts[GetSession()]):
        Count
    else:
        0

AddRound():void =
    if (set RoundCounts[GetSession()] = GetRoundCount() + 1):
        Print("ラウンド {GetRoundCount()}")
```

値が増えてきたら、mapを増やすのではなく、クラスを1つ作ってその中にまとめると管理しやすくなります。

## 動きと注意点
今は「現在のラウンドに対応するセッション」ですが、将来はゲーム全体で1つに変わる可能性があります。ラウンドが変わると値も消える、という動きには頼らず、消したい値はラウンドの始めに自分で初期化します。

## 宣言
```verse
# Returns the `session` corresponding to the current round.  The result can be used with `weak_map` to implement global variables.
# Note: may be changed in a future release to return a single instance per game. Round-local behavior should not be relied upon.
GetSession<native><public>()<reads>:session
```

## 関連
- [session](../session/README.md)
- [weak_map のキー選び](../../../uefn/01_VerseLanguage/WeakMapScopes.md)
