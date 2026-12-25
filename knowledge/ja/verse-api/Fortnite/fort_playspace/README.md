# fort_playspace

> 要約: 今この島で遊んでいる人の一覧と、参加や退出の知らせをまとめて持っている型です。「全員に何かする」処理は、ここから人を取り出すところから始まります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Playspaces`

## 使いどころ
`creative_device`の中では`GetPlayspace()`、componentの中では`Entity.GetPlayspaceForEntity[]`で受け取ります。`GetPlayspaceForEntity`は失敗する関数なので、`if`の中で使います。自分では作れない型です。

チーム分けも、ここの`GetTeamCollection()`から始めます（[fort_team_collection](../fort_team_collection/README.md)）。

## 使い方
次の例は、全員が準備ボタンを押すと出口が開く仕掛けです。後から来た人も待ち、途中で抜けた人は待ちません。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 全員が準備ボタンを押したら、出口のバリアを消す
ready_check_device := class(creative_device):
    @editable
    ReadyButton:button_device = button_device{}

    @editable
    ExitBarrier:barrier_device = barrier_device{}

    # 今いる人と、準備ができたか
    var Members:[player]logic = map{}

    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        Playspace.PlayerAddedEvent().Subscribe(OnJoined)
        Playspace.PlayerRemovedEvent().Subscribe(OnLeft)
        ReadyButton.InteractedWithEvent.Subscribe(OnReady)
        for (Player : Playspace.GetPlayers()):
            OnJoined(Player)

    OnJoined(Player:player):void =
        if (not Members[Player], set Members[Player] = false) {}

    OnLeft(Leaver:player):void =
        if (not GetPlayspace().GetPlayers().Find[Leaver]):
            var Rest:[player]logic = map{}
            for (Player -> IsReady : Members, Player <> Leaver):
                if (set Rest[Player] = IsReady) {}
            set Members = Rest
            # 待っていた最後の 1 人が抜けた場合も、ここで開く
            OpenIfAllReady()

    OnReady(Agent:agent):void =
        if (Player := player[Agent], set Members[Player] = true):
            OpenIfAllReady()

    OpenIfAllReady():void =
        Waiting := for (Player -> IsReady : Members, not IsReady?):
            Player
        if (Members.Length > 0, Waiting.Length = 0):
            ExitBarrier.Disable()
```

`PlayerAddedEvent`は、サブスクライブした後に来た人しか知らせません。先にいた人は`GetPlayers`で取り出して、同じ`OnJoined`へ渡します。サブスクライブと`GetPlayers`の間に`Sleep`などの待ちを入れると、その間に来た人を取りこぼすので、続けて書きます。

`OnJoined`の`not Members[Player]`は、同じ人で2回呼ばれたときに、準備済みを消さないための確認です。

忘れやすいのが、人が抜けたときの判定です。残りの全員が準備済みなら、もうボタンは押されません。`OnLeft`でも調べ直さないと、出口は開かないままです。

## 動きと注意点
### GetPlayersとGetParticipants
`GetPlayers`は人間のプレイヤーだけです。AIのキャラクターも含めたいときは`GetParticipants`を使います。こちらは`agent`の配列なので、プレイヤー専用の処理をするときは`player[Agent]`で確かめます。

`ParticipantAddedEvent`と`ParticipantRemovedEvent`も、同じようにAIを含めた参加と退出の知らせです。

### ラウンドをまたぐとき
ラウンド制の島では、ラウンドが始まるたびに受け取り直し、参加と退出のサブスクライブもやり直します。前のラウンドのサブスクライブは`Cancel`してください（[参加とラウンドの流れ](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)）。

## 宣言
```verse
# A nested container that scopes objects, style, gameplay rules, visuals, etc. All objects and players in an experience will belong to a fort_playspace. There is typically one `fort_playspace` for an entire experience, though this may change in the future as the platform evolves.
# 
# To access the `fort_playspace` for a `creative_device` use `creative_device.GetPlayspace`.
fort_playspace<native><public> := interface<epic_internal>:
    # Get all human `player`s that are in the current `fort_playspace`.
    GetPlayers<public>()<transacts>:[]player

    # Get the `fort_team_collection` for the current `fort_playspace`.
    GetTeamCollection<public>()<transacts>:fort_team_collection

    # Signaled when a human `player` joins the `fort_playspace`. Returns a subscribable with a payload of the`player` that entered the `fort_playspace`.
    PlayerAddedEvent<public>():listenable(player)

    # Signaled when a human `player` leaves the `fort_playspace`. Returns a subscribable with a payload of the`player` that left the `fort_playspace`.
    PlayerRemovedEvent<public>():listenable(player)

    # Get all `agent`s that are participating in the current `fort_playspace` experience. Participants might be human players (of `player` type) or AI-controlled characters (of `agent` type) that are registered and affecting the participant's count.
    GetParticipants<public>()<transacts>:[]agent

    # Signaled when a participant `agent` joins the `fort_playspace`. Returns a subscribable with a payload of the`agent` that entered the `fort_playspace`.
    ParticipantAddedEvent<public>():listenable(agent)

    # Signaled when a participant `agent` leaves the `fort_playspace`. Returns a subscribable with a payload of the`agent` that left the `fort_playspace`.
    ParticipantRemovedEvent<public>():listenable(agent)
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetPlayers` | 今いる人間のプレイヤーを全員返す。 |
| `GetTeamCollection` | チームを扱う[fort_team_collection](../fort_team_collection/README.md)を返す。 |
| `PlayerAddedEvent` | プレイヤーが参加したときに知らせる。先にいた人の分は来ない。 |
| [PlayerRemovedEvent](PlayerRemovedEvent.md) | プレイヤーが退出したときに知らせる。 |
| `GetParticipants` | AIのキャラクターも含めた参加者を全員返す。 |
| `ParticipantAddedEvent` | AIも含めて、参加者が増えたときに知らせる。 |
| `ParticipantRemovedEvent` | AIも含めて、参加者が減ったときに知らせる。 |
| `GetHUDController`（拡張） | 標準のHUDの表示を切り替える[fort_hud_controller](../fort_hud_controller/README.md)を返す。 |

## 関連
- [参加とラウンドの流れ](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)
- [退出の後始末](../../../uefn/04_Gameplay_Platform/PlayerLeaveCleanup.md)
- [player](../../Verse/player/README.md)
