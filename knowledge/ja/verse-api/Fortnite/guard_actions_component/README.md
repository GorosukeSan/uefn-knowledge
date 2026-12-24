# guard_actions_component

> 要約: Fortnite ガードの AI アクションを管理するコンポーネント。`npc_actions_component` を継承する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
# Fortnite Guards AI actions management
guard_actions_component<native><public> := class<final_super><epic_internal>(npc_actions_component):
    # Roam around the current position. Use 'Tether' to specify the radius; otherwise, the Fortnite guard will roam anywhere.
    RoamAround<native><public>(?MovementType:movement_type = external {})<suspends>:result(void, ai_action_error_type)

    # Move in range to attack the current target.
    MoveInRangeToAttack<native><public>()<suspends>:result(void, ai_action_error_type)

    # Change stance to crouch. Will never complete unless interrupted.
    Crouch<native><public>()<suspends>:result(void, ai_action_error_type)

    # Go back to standing.
    StandUp<native><public>()<suspends>:result(void, ai_action_error_type)

    # Trigger a jump.
    Jump<native><public>()<suspends>:result(void, ai_action_error_type)

    # Trigger a slide.
    Slide<native><public>()<suspends>:result(void, ai_action_error_type)

    # Play a random emote from the character emotes bank.
    PlayRandomEmote<native><public>()<suspends>:result(void, ai_action_error_type)

    # Revive the specified target.
    Revive<native><public>(Target:entity)<suspends>:result(void, ai_action_error_type)

    # Attack the target. The target must have been detected.
    Attack<native><public>(Target:entity)<suspends>:result(void, ai_action_error_type)

    # Tether the NPC to a position.
    #  'Radius' is in centimeters.
    Tether<native><public>(Location:(/Verse.org/SpatialMath:)vector3, Radius:float):void

    # Tether the NPC to an entity.
    #  'Radius' is in centimeters.
    Tether<native><public>(Target:entity, Radius:float):void

    # Untether the NPC.
    Untether<native><public>():void
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [RoamAround](RoamAround.md) | 現在位置の周辺をうろつく。完了まで待機する（`<suspends>`）。`?MovementType`で移動方法を指定できる。結果は`result(void, ai_action_error_type)`で返る。 |
| [MoveInRangeToAttack](MoveInRangeToAttack.md) | 現在の標的を攻撃できる範囲まで移動する。完了まで待機する（`<suspends>`）。結果は`result(void, ai_action_error_type)`で返る。 |
| [Crouch](Crouch.md) | スタンスをしゃがみに変える。中断されない限り完了しない（`<suspends>`）。結果は`result(void, ai_action_error_type)`で返る。 |
| [StandUp](StandUp.md) | 立ち姿勢に戻る。完了まで待機する（`<suspends>`）。結果は`result(void, ai_action_error_type)`で返る。 |
| [Jump](Jump.md) | ジャンプを実行する。完了まで待機する（`<suspends>`）。結果は`result(void, ai_action_error_type)`で返る。 |
| [Slide](Slide.md) | スライディングを実行する。完了まで待機する（`<suspends>`）。結果は`result(void, ai_action_error_type)`で返る。 |
| [PlayRandomEmote](PlayRandomEmote.md) | キャラクターのエモート集からランダムに1つ再生する。完了まで待機する（`<suspends>`）。結果は`result(void, ai_action_error_type)`で返る。 |
| [Revive](Revive.md) | 指定した`Target`を蘇生する。完了まで待機する（`<suspends>`）。結果は`result(void, ai_action_error_type)`で返る。 |
| [Attack](Attack.md) | 検知済みの`Target`を攻撃する。完了まで待機する（`<suspends>`）。結果は`result(void, ai_action_error_type)`で返る。 |
| [Tether](Tether.md) | NPCを指定の位置（`vector3`）または`entity`の周囲に繋ぎ止める。`Radius`はセンチメートル単位。 |
| [Untether](Untether.md) | NPCの繋ぎ止めを解除する。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
