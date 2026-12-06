# chat_channel

> 要約: チャットチャンネルの抽象基底クラス（`enableable` を継承）。名前 `Name` とグループ `Group` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Chat`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
chat_channel<native><public>(member_info:subtype(member_info_interface)) := class<unique><abstract><internal>(enableable):
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Name` | `Name<public>:message` |  |
| `Group` | `Group<public>:agent_group_interface(member_info)` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Chat_chat_channel_Variance](Chat_chat_channel_Variance.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## 注意点
- `<internal>` のためユーザーコードからは直接使えない。
