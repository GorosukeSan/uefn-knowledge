# guard_awareness_component
> 要約: ガードが今どれだけ警戒しているか、誰を一番の脅威と見ているかを読むcomponentです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 使いどころ
見つかりそうになったら画面に「！」を出す、警報を鳴らす、といったステルスの演出に使えます。見る・聞く・触れるで気付いた相手の一覧とイベントは、継承元の[npc_awareness_component](../npc_awareness_component/README.md)にあり、ガード以外のNPCでも使えます。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

alarm_guard_behavior := class(npc_behavior):
    OnBegin<override>()<suspends>:void =
        if (Npc := GetAgent[], Awareness := Npc.GetComponent[guard_awareness_component]):
            loop:
                Level := Awareness.AlertLevelChangeEvent.Await()
                case (Level):
                    guard_alert_level.Suspicious =>
                        Print("怪しんでいる")
                    guard_alert_level.Alerted =>
                        Print("見つかった！")
                    guard_alert_level.LostTarget =>
                        Print("見失った")
                    _ =>
                        Print("落ち着いている")
```

警戒は4段階です。

| `guard_alert_level` | 状態 |
| --- | --- |
| `Unaware` | 誰にも気付いていない |
| `Suspicious` | 何かを見たが、敵とは分かっていない |
| `Alerted` | 敵だと分かっている |
| `LostTarget` | 敵だと分かっているが、見失った |

`AlertLevel`はガード全体の警戒です。複数の人で遊ぶ島で「自分が見つかっているか」を出すなら、`GetAlertLevel(相手)`で1人ずつ調べます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
# Fortnite Guard perception management
guard_awareness_component<native><public> := class<final_super><epic_internal>(npc_awareness_component):
    # Potentially detected obstacle.
    var<private> DetectedObstacle<native><public>:?entity = external {}

    # Event when a new obstacle is detected.
    DetectObstacleEvent<native><public>:listenable(entity) = external {}

    # Event when the current obstacle was forgotten.
    ForgetObstacleEvent<native><public>:listenable(entity) = external {}

    # Information about the primary threat.
    var<private> PrimaryThreat<native><public>:?npc_target_info = external {}

    # Event when the primary threat has changed.
    PrimaryThreatChangeEvent<native><public>:listenable(npc_target_info) = external {}

    # Current alert level.
    var<private> AlertLevel<native><public>:guard_alert_level = external {}

    # Event when the alert level has changed.
    AlertLevelChangeEvent<native><public>:listenable(guard_alert_level) = external {}

    # Get the current alert level for a specific target.
    GetAlertLevel<native><public>(Target:entity)<reads>:guard_alert_level
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AlertLevel` | `guard_alert_level` | 今の警戒の段階。 |
| `AlertLevelChangeEvent` | `listenable(guard_alert_level)` | 警戒の段階が変わったときに届く。 |
| `PrimaryThreat` | `?npc_target_info` | 一番の脅威。いなければ`false`。 |
| `PrimaryThreatChangeEvent` | `listenable(npc_target_info)` | 一番の脅威が変わったときに届く。 |
| `DetectedObstacle` | `?entity` | 気付いている障害物。 |
| `DetectObstacleEvent` | `listenable(entity)` | 新しい障害物に気付いたときに届く。 |
| `ForgetObstacleEvent` | `listenable(entity)` | 障害物を忘れたときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetAlertLevel` | 指定した相手への警戒の段階を返す。 |
