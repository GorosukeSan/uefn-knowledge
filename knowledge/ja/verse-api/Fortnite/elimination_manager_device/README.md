# elimination_manager_device

> 要約: `agent` や指定ターゲットが倒されたときにアイテムをスポーンするデバイス。`base_item_spawner_device` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to spawn items when an `agent` or specified target is eliminated.
elimination_manager_device<public> := class<concrete><final>(base_item_spawner_device):
    # Signaled when a qualifying elimination occurs.
    # Sends the eliminated `agent`.
    EliminatedEvent<public>:listenable(agent) = external {}

    # Signaled when a qualifying elimination occurs.
    # Sends the eliminator `agent`. If the eliminator is a non-agent then `false` is returned.
    EliminationEvent<public>:listenable(?agent) = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `EliminatedEvent` | `EliminatedEvent<public>:listenable(agent) = external {}` | Signaled when a qualifying elimination occurs. Sends the eliminated `agent`. |
| `EliminationEvent` | `EliminationEvent<public>:listenable(?agent) = external {}` | Signaled when a qualifying elimination occurs. Sends the eliminator `agent`. If the eliminator is a non-agent then `false` is returned. |

## 実機での挙動
<!-- CHK:BEGIN -->
