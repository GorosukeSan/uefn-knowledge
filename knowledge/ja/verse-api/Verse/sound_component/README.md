# sound_component

> 要約: サウンドコンポーネントの抽象基底クラス（`enableable` を実装）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
sound_component<native><public> := class<abstract><final_super><epic_internal>(component, enableable):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AutoPlay` `@editable` | `var<private> AutoPlay<native><public>:logic = external {}` |  |
| `Enabled` `@editable` | `var<private> Enabled<native><public>:logic = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Play](Play.md) | Play the sound asset |
| [Stop](Stop.md) | Stop the sound asset |
| [Enable](Enable.md) | Enable the sound component. |
| [Disable](Disable.md) | Disable the sound component. |
| [IsEnabled](IsEnabled.md) | Succeeds if the sound component is enabled, fails if it is disabled. |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接継承できない。
