# quest_membership

> 要約: クエストと参加者を参加情報とともに結び付ける記録クラス。`Quest`・`Participant`・`Info` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Record binding a quest to a participant with participation info.
quest_membership<native><public> := class<final><epic_internal>:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Quest` | `Quest<native><public>:quest` | The quest this membership belongs to. |
| `Participant` | `Participant<native><public>:quest_participant` | The participant in this membership. |
| `Info` | `Info<native><public>:quest_participant_info` | This membership's live participation info. |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。
