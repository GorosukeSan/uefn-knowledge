# Simulation（モジュール直下の関数・値）

> 要約: 時間を待つ`Sleep`、始まってからの秒数、今のセッションの取得と、`@editable`に付ける設定がそろったモジュールです。ほとんどのVerseファイルで`using`します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation`

## 関数
| 関数 | 説明 |
| --- | --- |
| `Sleep` | 指定した秒数だけ待つ |
| `GetSimulationElapsedTime` | 始まってからの秒数。経過時間を測るときに使う |
| `GetSession` | 今のセッション。`weak_map(session, …)`のキーにする |

## 関連
- [session](../session/README.md)
- [editable](../editable/README.md)
