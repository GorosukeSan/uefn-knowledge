# attribute_evaluator_device

> Summary: Evaluates attributes for `agent` when signaled from other devices. Acts as branching logic, checking whether the `agent` associated with the signal passes all of the tests setup in this device, then sends a signal on either `PassEvent` or `FailEvent`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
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

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `PassEvent` | `PassEvent<public>:listenable(agent) = external {}` | Signaled when the `agent` from `EvaluateAgent` passes the requirements specified by this device. Sends the `agent` originally passed to this device in `Evaluate |
| `FailEvent` | `FailEvent<public>:listenable(agent) = external {}` | Signaled when the `agent` from `EvaluateAgent` fails the requirements specified by this device. Sends the `agent` originally passed to this device in `EvaluateA |

## Functions
| Function | Description (digest) |
| --- | --- |
| [EvaluateAgent](EvaluateAgent.md) | Tests whether the specified agent satisfies the required conditions specified on the device (e.g. eliminations/score), a |

## Behavior in the editor
<!-- CHK:BEGIN -->
