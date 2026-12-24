# children_streaming_policy

> 要約: 子の`entity`を、親と一緒に読み込むか、別々に読み込むかを表す列挙型です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使い方
`Atomic`は、親がそろうときに子もそろいます。ドアと取っ手のように、欠けると困る組み合わせ向けです。`Discrete`は子が別々に読み込まれるので、親が見えていても子はまだ、という瞬間があります。

この値を受け取る関数もフィールドもなく、Verseからは設定できません（v44.10）。

## 宣言
```verse
# Child entities client streaming modes
children_streaming_policy<native><public> := enum:
    # Child entities are loaded atomically with their parent.
    Atomic
    # Child entities are loaded independently from their parent.
    Discrete
```

## 値
| 値 | 意味 |
| --- | --- |
| `Atomic` | 親とまとめて読み込む |
| `Discrete` | 親とは別に読み込む |

## 関連
- [entity_streaming_policy](../entity_streaming_policy/README.md)
