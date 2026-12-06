# guard_actions_component

> 要約: Fortnite ガードの AI アクションを管理するコンポーネント。`npc_actions_component` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
# Fortnite Guards AI actions management
guard_actions_component<native><public> := class<final_super><epic_internal>(npc_actions_component):
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [RoamAround](RoamAround.md) | Roam around the current position. Use 'Tether' to specify the radius; otherwise, the Fortnite guard will roam anywhere. |
| [MoveInRangeToAttack](MoveInRangeToAttack.md) | Move in range to attack the current target. |
| [Crouch](Crouch.md) | Change stance to crouch. Will never complete unless interrupted. |
| [StandUp](StandUp.md) | Go back to standing. |
| [Jump](Jump.md) | Trigger a jump. |
| [Slide](Slide.md) | Trigger a slide. |
| [PlayRandomEmote](PlayRandomEmote.md) | Play a random emote from the character emotes bank. |
| [Revive](Revive.md) | Revive the specified target. |
| [Attack](Attack.md) | Attack the target. The target must have been detected. |
| [Tether](Tether.md) | Tether the NPC to a position. 'Radius' is in centimeters. |
| [Untether](Untether.md) | Untether the NPC. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
