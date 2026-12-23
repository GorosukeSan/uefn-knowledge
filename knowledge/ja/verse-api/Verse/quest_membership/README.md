# quest_membership

> 要約: クエストと参加者を参加情報とともに結び付ける記録クラス。`Quest`・`Participant`・`Info` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Record binding a quest to a participant with participation info.
quest_membership<native><public> := class<final><epic_internal>:
    # The quest this membership belongs to.
    Quest<native><public>:quest

    # The participant in this membership.
    Participant<native><public>:quest_participant

    # This membership's live participation info.
    Info<native><public>:quest_participant_info
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Quest` | `Quest<native><public>:quest` | The quest this membership belongs to. |
| `Participant` | `Participant<native><public>:quest_participant` | The participant in this membership. |
| `Info` | `Info<native><public>:quest_participant_info` | This membership's live participation info. |

## 仕様（宣言）
- `M.Info` の `SetContribute(false)` などは membership を通して呼べ、実機でも反映される。
- 実機の記録: Join の成功側の `Info` は渡した参加情報と同じ内容（`ok(c=1o=1r=1)`）。

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。
