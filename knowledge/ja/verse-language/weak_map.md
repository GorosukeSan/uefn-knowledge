# weak_map

> 要約: モジュール直下で変数を持ちたいときに使う`weak_map`の制限と、保存データになってしまう使い方を紹介します。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

var Visits:weak_map(session, int) = map{}

AddVisit()<transacts><decides>:int =
    Current := Visits[GetSession()] or 0
    set Visits[GetSession()] = Current + 1
    Visits[GetSession()]
```

セッションごとに、訪問回数を数える例です。モジュール直下に`var`で置けるのは`weak_map`だけで、キーは`session`か`player`になります。

`weak_map`は1件ずつの取得と書き込みしかできないmapです。無いキーを読むと失敗するので、`or 0`で最初の値を用意しています。`session`と`GetSession()`には`using { /Verse.org/Simulation }`が必要です。

## 書き方
```verse
var M:weak_map(session, int) = map{}     # モジュール直下

F():void =
    var W:weak_map(int, int) = map{}     # ローカルなら、=で比べられる型は全部キーにできる
```

`set M[K] = V`は、`if`の条件や`<decides>`の関数の中のような、[失敗コンテキスト](failure.md)に書いてください。

## playerをキーにすると保存データ

`weak_map(player, T)`は保存データとして扱われます。プロジェクト全体で、保存データになる`var`は6個までです（v43.00のビルド）。そのうち、値の型がclass以外のもの（`weak_map(player, int)`など）は3個までです。

もし`weak_map(player, ...)`に一時的なプレイヤーの状態を置くと、保存扱いになってしまいます。実行中だけのデータは、`weak_map(session, T)`に置きましょう。

キーが`player`か`session`かで、値にできる型も変わります。

| モジュール直下の`var` | 値にできる型 |
|---|---|
| `weak_map(player, T)` | `T`は[persistable](persistable.md)な型だけです。普通のclassなどはV3502 |
| `weak_map(session, T)` | 普通のclassやstructも置けます |
| `weak_map(agent, T)` | キーにできません（V3502） |

ローカルやclassのフィールドの`weak_map`にはこの制限が無く、`weak_map(agent, int)`も書けます。

それと、退出したプレイヤーをキーにして保存データの`weak_map`を読み書きすると、失敗ではなく実行時エラーになります。先に`Player.IsActive[]`で確かめてください（[WeakMapのスコープ](../uefn/01_VerseLanguage/WeakMapScopes.md)）。

なお、UEFNの外の型チェッカーに保存の設定が無いと、モジュール直下の`weak_map(player, T)`はV3502になります。

## できないこと

数える、`for`で回す、丸ごと読むといった操作はできません。全員分を回したい場合は、一覧を別の配列やmapで持っておいてあげましょう。

| 書いたもの | 結果 |
|---|---|
| モジュール直下の`weak_map(int, int)` | V3502（キーは`session`か`player`） |
| モジュール直下で`set M = map{}`と丸ごと入れ替える | V3502 |
| モジュール直下のものを`X := M`と丸ごと読む | V3502 |
| モジュール直下の`var X:int`や`var X:[int]int` | V3502（`weak_map`だけです） |
| ローカルの`set M = map{}` | 通る |
| `.Length` / `for`で回す | V3506 / V3524 |
| `ConcatenateMaps`、`=` | V3509 |
| `W:weak_map(int, int)`にmapを代入 / 逆 | 通る / V3509（戻り値ならV3510） |
| `=`で比べられない型のキー | V3509 |
| 無いキーを読む | 失敗する |

## 関連
- [map](map.md) / [var](var.md) / [set](set.md) / [persistable](persistable.md)
- [WeakMapのスコープ](../uefn/01_VerseLanguage/WeakMapScopes.md)
