# log_level
> 要約: ログの重要度です。[log](../log/README.md)の`Print`に`?Level := log_level.Warning`のように渡します。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/Diagnostics`

## 使いどころ
ふだんは`Normal`のままで足ります。`Warning`を付けた行は、出力の中で警告として区別されます。「起きてもゲームは続くが、設定がおかしい」なら`Warning`、「続けられない」なら`Error`、と決めておくと、あとで探しやすくなります。

グローバルの`Print(..., ?Level)`にも同じ型を渡せます。

## 宣言
```verse
# log levels available for various log commands
log_level<native><public> := enum:
    Debug
    Verbose
    Normal
    Warning
    Error
```

## 値
| 値 | 説明 |
| --- | --- |
| `Debug` | 調べものの間だけ使う細かい記録。 |
| `Verbose` | ふだんは要らない詳しい記録。 |
| `Normal` | ふつうの記録。省いたときの値。 |
| `Warning` | おかしいが、続けられる。 |
| `Error` | 続けられない、または直す必要がある。 |

## 関連
- [log](../log/README.md)
