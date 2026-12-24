# npc_awareness_component

> 要約: Fortnite NPC の知覚を管理するコンポーネント。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
# Fortnite NPC perception management
npc_awareness_component<native><public> := class<final_super><epic_internal>(component):
    # Information about all detected targets.
    var<private> DetectedTargets<native><public>:[]npc_target_info = external {}

    # Event when a target was detected.
    DetectTargetEvent<native><public>:listenable(npc_target_info) = external {}

    # Event when a target was forgotten.
    ForgetTargetEvent<native><public>:listenable(entity) = external {}

    # Event when a target is seen. Sight sense must be active.
    SeeTargetEvent<native><public>:listenable(npc_target_info) = external {}

    # Event when a target is heard. Hearing sense must be active.
    HearTargetEvent<native><public>:listenable(npc_target_info) = external {}

    # Event when a target is touched. Touch sense must be active.
    TouchTargetEvent<native><public>:listenable(npc_target_info) = external {}
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DetectedTargets` | `var<private> DetectedTargets<native><public>:[]npc_target_info = external {}` | 検出したすべての対象の情報。 |
| `DetectTargetEvent` | `DetectTargetEvent<native><public>:listenable(npc_target_info) = external {}` | 対象を検出したときのイベント。 |
| `ForgetTargetEvent` | `ForgetTargetEvent<native><public>:listenable(entity) = external {}` | 対象を忘れたときのイベント。 |
| `SeeTargetEvent` | `SeeTargetEvent<native><public>:listenable(npc_target_info) = external {}` | 対象を見たときのイベント。視覚の感覚が有効である必要がある。 |
| `HearTargetEvent` | `HearTargetEvent<native><public>:listenable(npc_target_info) = external {}` | 対象の音を聞いたときのイベント。聴覚の感覚が有効である必要がある。 |
| `TouchTargetEvent` | `TouchTargetEvent<native><public>:listenable(npc_target_info) = external {}` | 対象に触れたときのイベント。触覚の感覚が有効である必要がある。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
