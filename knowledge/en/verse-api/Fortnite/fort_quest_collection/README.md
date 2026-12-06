# fort_quest_collection

> Summary: The quest collection whose quests show in the Fortnite quest UI; only quests implementing `has_description` display. `has_icon`, `has_objective` and `has_quest_rewards` supply a shown quest's badge, progress and rewards.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Progression`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# The quest collection whose quests show in the Fortnite quest UI; only quests implementing `has_description` display.
# `has_icon`, `has_objective` and `has_quest_rewards` supply a shown quest's badge, progress and rewards.
fort_quest_collection<native><public> := class<final>((/Verse.org:)Progression.quest_collection):
```
