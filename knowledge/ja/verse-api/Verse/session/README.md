# session

> 要約: ラウンドごとに1つだけ存在するインスタンスの型。現在のものを `GetSession` で取得する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
# Type for which there is a single instance per round.  Use `GetSession` to get the current round's `session` instance. May be used with `weak_map` to implement global variables.
# Note: may be changed in a future release to a single instance per game. Round-local behavior should not be relied upon.
session<native><public> := class<unique><module_scoped_var_weak_map_key><epic_internal>:
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Environment](Environment.md)（拡張） |  |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。
