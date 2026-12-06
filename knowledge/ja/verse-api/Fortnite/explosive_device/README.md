# explosive_device

> 要約: 破壊または作動したときに周囲の半径内にダメージを与えるハザード。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Hazard which deals damage in a radius around it when destroyed or triggered.
explosive_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ExplodedEvent` | `ExplodedEvent<public>:listenable(agent) = external {}` | Signaled when this device explodes. Sends the `agent` that caused the explosion. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Show](Show.md) | Shows this device in the world. |
| [Hide](Hide.md) | Hides this device from the world. |
| [Reset](Reset.md) | Resets this device. |
| [Explode](Explode.md) | Triggers this device to explode. Passes `Agent` as the instigator of the resulting `ExplodedEvent`. |
