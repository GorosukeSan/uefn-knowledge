# FortPlayerUtilities（モジュール）

> 要約: プレイヤーのリスポーン、ロビーへの移動、観戦の状態を扱う関数のモジュールです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/FortPlayerUtilities`

## 使い方
次の例は、ボタンを押した人を、レベルに置いた目印の場所へリスポーンさせます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/FortPlayerUtilities }
using { /Verse.org/Simulation }

restart_button_device := class(creative_device):
    @editable
    RestartButton:button_device = button_device{}

    # 戻す場所の目印
    @editable
    StartMarker:creative_prop = creative_prop{}

    var Subscription:?cancelable = false

    OnBegin<override>()<suspends>:void =
        set Subscription = option{RestartButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        if (Active := Subscription?):
            Active.Cancel()

    OnPressed(Agent:agent):void =
        Agent.Respawn(StartMarker.GetGlobalTransform())
```

`Respawn`は、倒れている人だけでなく生きている人にも使えます。生きている人に呼ぶと、キャラクターは同じまま、指定した場所へ移りました（v44.10）。ただし、所持品や体力が初期化され、撃破されたときのような通知も届きます。最初からやり直させるのではなく、場所を移すだけなら、[fort_character](../../Fortnite/fort_character/README.md)の`TeleportTo[]`を使います。

## 動きと注意点
### 向きは左右だけ反映される
`Respawn`に渡した回転のうち、使われるのは左右の向き（ヨー）だけです。目印を傾けて置いても、キャラクターは傾きません。

### 観戦の状態
`IsSpectator[]`と`GetSpectatedAgent[]`は、観戦していない人では失敗します。だれにも見られていない人の`GetSpectators()`は空の配列です。

ただし、`IsSpectator[]`だけで「今遊んでいる人」を数えるのは避けます。途中参加で観戦から始まった人では、成功しなかったことがあります（[参加とラウンドの流れ](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)）。

## 関数
| 関数 | 説明 |
| --- | --- |
| `Respawn`（拡張） | 位置と回転、または`transform`を渡して、その場所へリスポーンさせる |
| `SendToLobby`（拡張） | プレイヤーをロビーへ戻す |
| `IsSpectator`（拡張） | 観戦中なら成功する |
| `GetSpectatedAgent`（拡張） | その人が観戦している相手を返す。だれも観戦していなければ失敗する |
| `GetSpectators`（拡張） | その人を観戦している人の一覧を返す |
| `GetPlayersSpectating`（拡張） | その人を観戦している`player`の一覧を返す |

## 関連
- [fort_character](../../Fortnite/fort_character/README.md)
- [player_spawner_device](../../Fortnite/player_spawner_device/README.md)
- [撃破・リスポーン・観戦と終了判定](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)
