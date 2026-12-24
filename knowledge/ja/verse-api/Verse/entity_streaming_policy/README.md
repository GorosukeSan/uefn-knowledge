# entity_streaming_policy

> 要約: `entity`をプレイヤーの画面へいつ読み込むかを表す列挙型です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使い方
広い島では、遠くの物は読み込まずに負荷を下げます。`Spatial`がその対象で、場所に応じて読み込まれます。`NonSpatial`は場所では決めず、`Persistent`は常に読み込まれたままです。

この値を受け取る関数もフィールドもなく、Verseからは設定できません（v44.10）。

## 宣言
```verse
# Entity client streaming modes
entity_streaming_policy<native><public> := enum:
    # Entity will be spatially loaded.
    Spatial
    # Entity will be non-spatially loaded.
    NonSpatial
    # Entity will be always loaded.
    Persistent
```

## 値
| 値 | 意味 |
| --- | --- |
| `Spatial` | 場所に応じて読み込む |
| `NonSpatial` | 場所によらず読み込む |
| `Persistent` | 常に読み込んでおく |

## 関連
- [children_streaming_policy](../children_streaming_policy/README.md)
