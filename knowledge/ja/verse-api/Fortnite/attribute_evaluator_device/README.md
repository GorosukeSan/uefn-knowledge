# attribute_evaluator_device

> 要約: 他デバイスからの信号を受けたとき、`agent` が設定した条件をすべて満たすかを調べて、`PassEvent` か `FailEvent` に信号を送る分岐デバイス。`trigger_base_device` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Evaluates attributes for `agent` when signaled from other devices. Acts as branching logic, checking whether the `agent` associated with the signal passes all of the tests setup in this device, then sends a signal on either `PassEvent` or `FailEvent`.
attribute_evaluator_device<public> := class<concrete><final>(trigger_base_device):
    # Signaled when the `agent` from `EvaluateAgent` passes the requirements specified by this device.
    # Sends the `agent` originally passed to this device in `EvaluateAgent`.
    PassEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` from `EvaluateAgent` fails the requirements specified by this device.
    # Sends the `agent` originally passed to this device in `EvaluateAgent`.
    FailEvent<public>:listenable(agent) = external {}

    # Tests whether the specified agent satisfies the required conditions specified on the device (e.g. eliminations/score), and fires either the `PassEvent` or `FailEvent` accordingly.
    EvaluateAgent<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `PassEvent` | `PassEvent<public>:listenable(agent) = external {}` | Signaled when the `agent` from `EvaluateAgent` passes the requirements specified by this device. Sends the `agent` originally passed to this device in `Evaluate |
| `FailEvent` | `FailEvent<public>:listenable(agent) = external {}` | Signaled when the `agent` from `EvaluateAgent` fails the requirements specified by this device. Sends the `agent` originally passed to this device in `EvaluateA |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [EvaluateAgent](EvaluateAgent.md) | Tests whether the specified agent satisfies the required conditions specified on the device (e.g. eliminations/score), a |

## 実機での挙動
<!-- CHK:BEGIN -->
