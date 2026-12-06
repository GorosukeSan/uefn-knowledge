# fort_quest_collection

> 要約: Fortnite のクエスト UI に表示されるクエストのコレクション。`has_description` を実装したクエストだけが表示される。`quest_collection` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Progression`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# The quest collection whose quests show in the Fortnite quest UI; only quests implementing `has_description` display.
# `has_icon`, `has_objective` and `has_quest_rewards` supply a shown quest's badge, progress and rewards.
fort_quest_collection<native><public> := class<final>((/Verse.org:)Progression.quest_collection):
```
