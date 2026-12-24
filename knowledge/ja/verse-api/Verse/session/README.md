# session
> 要約: 今のラウンドを表す値です。`GetSession()`で取り、`weak_map`のキーにして「島に1つだけの変数」を作るために使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation`

## 使い方
Verseには、どこからでも書き換えられる普通のグローバル変数がありません。代わりに、`session`をキーにした`weak_map`をモジュールに置きます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# このラウンドで全員が集めたコインの数
var TeamCoins:weak_map(session, int) = map{}

AddTeamCoins(Amount:int):void =
    Session := GetSession()
    Current := TeamCoins[Session] or 0
    if (set TeamCoins[Session] = Current + Amount) {}

GetTeamCoins():int =
    TeamCoins[GetSession()] or 0
```

ラウンドが変わると別の`session`になるので、値は無かったことになり、`or 0`の側から始まります。プレイヤーごとの記録を残したいなら、キーを`player`にした保存データを使います。

## 動きと注意点
### ラウンドごとであることに頼らない
今はラウンドごとに1つですが、digestには「将来、ゲーム全体で1つに変わるかもしれない」とあります。ラウンドの始まりに0へ戻したい値は、自動で消えることに任せず、自分で入れ直しておくと安全です。

### どこで動いているかを知る
`Environment()`は、UEFNから始めたセッションか、プレイテストか、公開版かを返します（[session_environment](../session_environment/README.md)）。デバッグ用の表示を公開版で消すときに使います。

## 宣言
```verse
# Type for which there is a single instance per round.  Use `GetSession` to get the current round's `session` instance. May be used with `weak_map` to implement global variables.
# Note: may be changed in a future release to a single instance per game. Round-local behavior should not be relied upon.
session<native><public> := class<unique><module_scoped_var_weak_map_key><epic_internal>:

@available {MinUploadedAtFNVersion := 3800}
(Session:session).Environment<native><public>()<transacts>:session_environment
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Environment`（拡張） | 今のセッションの種類を返す。 |

## 関連
- [weak_map](../../../verse-language/weak_map.md)
- [weak_mapの使い分け](../../../uefn/01_VerseLanguage/WeakMapScopes.md)
