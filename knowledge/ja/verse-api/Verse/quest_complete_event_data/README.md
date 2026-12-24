# quest_complete_event_data
> 要約: [quest_collection](../quest_collection/README.md)の`CompleteEvent`で届く、終わったクエストとその理由の組です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
コレクションのどのクエストが終わっても同じイベントに届くので、`Quest`で見分けます。自分のクエストの型なら、`party_quest[Data.Quest]`のようにキャストして中身を使えます。

届くのは、参加者の人数と関係なく1回です。人ごとの処理をしたいときは、[quest_membership_complete_event_data](../quest_membership_complete_event_data/README.md)の方を受け取ります。サブスクライブの例は[quest_collection](../quest_collection/README.md)にあります。

## 宣言
```verse
# Delivered by `quest_collection.CompleteEvent`.
quest_complete_event_data<native><public> := struct<epic_internal>:
    # The quest that completed.
    Quest<native><public>:quest

    # Why it completed.
    Reason<native><public>:complete_objective_reason
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Quest` | `quest` | 終わったクエスト。 |
| `Reason` | `complete_objective_reason` | 終わった理由。成功か失敗かをキャストで見分ける。 |

## 関連
- [quest_collection](../quest_collection/README.md)
- [complete_objective_reason](../complete_objective_reason/README.md)
