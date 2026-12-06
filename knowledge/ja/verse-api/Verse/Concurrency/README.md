# Concurrency（モジュール直下の関数・値）

> 要約: Concurrency（モジュール直下の関数・値）
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Concurrency`

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [awaitable](awaitable.md) |  |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `event(){} を awaitable(tuple()) として Await し Signal()` → `signaled`
