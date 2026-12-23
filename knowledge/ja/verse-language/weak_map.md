# weak_map

> 要約: モジュール直下で変数を持ちたいときに使う`weak_map`の制限と、保存データになってしまう使い方を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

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
# 断片
var M:weak_map(session, int) = map{}
var W:weak_map(int, int) = map{}
```

`set M[K] = V`は失敗コンテキストに書く必要があるので、`if`の外に書かないように気をつけてください。

## playerをキーにすると保存データ

`weak_map(player, T)`は保存データとして扱われます。プロジェクト全体で、persistentなvarは6個までです（v43.00のビルドで確認）。型チェッカーには保存の設定が無いため、この形はV3502になります。

もし`weak_map(player, ...)`に一時的なプレイヤーの状態を置くと、保存扱いになってしまいます。実行中だけのデータは、`weak_map(session, T)`に置きましょう。

## できないこと

数える、反復する、丸ごと読むといった操作はできません。全員分を回したい場合は、一覧を別の配列やmapで持っておいてあげましょう。

| 書いたもの | 結果 |
|---|---|
| モジュール直下の`weak_map(int, int)` | V3502（キーは`session`か`player`） |
| モジュール直下で`set M = map{}`と丸ごと扱う | V3502 |
| ローカルの`set M = map{}` | 通る |
| `.Length` / `for`で反復 | V3506 / V3524 |
| `ConcatenateMaps`、`=` | V3509 |
| mapをweak_mapに代入 / 逆 | 通る / V3510 |
| comparableでないキー | V3509 |
| 無いキーを読む | 失敗する |

## 関連
- [map](map.md) / [var](var.md) / [set](set.md) / [persistable](persistable.md)
- [WeakMapのスコープ](../uefn/01_VerseLanguage/WeakMapScopes.md)
