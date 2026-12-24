# fort_team_collection

> 要約: 島のチームをまとめて持っている型です。誰がどのチームにいるかを調べる、チームを移す、味方か敵かを見分ける、はここから行います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Teams`

## 使いどころ
[fort_playspace](../fort_playspace/README.md)の`GetTeamCollection()`で受け取ります。決まった人数で最初に分けるだけなら、島の設定とチームのデバイスで済みます。ゲームの途中で入れ替えたいときや、味方だけに反応する仕掛けで使いましょう。

## 使い方
次の例は、ボタンを押した人を、2チームのうち人数の少ない方へ入れます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Teams }
using { /Verse.org/Simulation }

# ボタンを押した人を、2 チームのうち人数が少ない方へ入れる
team_picker_device := class(creative_device):
    @editable
    JoinButton:button_device = button_device{}

    @editable
    Message:hud_message_device = hud_message_device{}

    JoinedText<localizes>(Number:int):message = "チーム{Number}に入った"

    OnBegin<override>()<suspends>:void =
        JoinButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Collection := GetPlayspace().GetTeamCollection()
        Teams := Collection.GetTeams()
        if:
            FirstTeam := Teams[0]
            SecondTeam := Teams[1]
            FirstCount := CountOthers(Collection, FirstTeam, Agent)
            SecondCount := CountOthers(Collection, SecondTeam, Agent)
            Index := if (FirstCount <= SecondCount) then 0 else 1
            Collection.AddToTeam[Agent, Teams[Index]]
        then:
            Message.Show(Agent, JoinedText(Index + 1))

    # 押した本人は数えない
    CountOthers(Collection:fort_team_collection, Team:team, Agent:agent)<transacts>:int =
        Members := Collection.GetAgents[Team] or array{}
        Others := for (Member : Members, Member <> Agent):
            Member
        Others.Length
```

`team`の値は自分では作れないので、`GetTeams()`の並びから取り出します。この並びは0から始まり、画面のチーム番号は1から始まります。表示するときに1を足しているのはこのためです。

`AddToTeam`は移動にも使います。前のチームから外す処理は要りません。すでに入っているチームを渡しても成功します（v44.00）。

## 動きと注意点
### 並びの数と使えるチーム
`GetTeams()`が返す数は、人のいるチームの数ではありません。v44.00では100個返りました。人がいるチームだけを扱うときは、`GetAgents[Team]`の人数を見て絞ります。

### 味方かどうか
`GetTeamAttitude[A, B]`は、2人または2チームの関係を`team_attitude`で返します。同じチームは`Friendly`、敵対は`Hostile`、どちらでもなければ`Neutral`です。チームに入っていない人を渡すと失敗します。

味方だけを通す扉なら、`GetTeamAttitude[Owner, Visitor] = team_attitude.Friendly`を`if`に書けば判定できます。

### チームが変わったことを知りたいとき
この型には、チームの変更を知らせるイベントがありません（v44.10）。自分で移すなら`AddToTeam`の直後に続きを書きます。[class_and_team_selector_device](../class_and_team_selector_device/README.md)で移すなら、そのデバイスの`TeamSwitchedEvent`で受け取れます。どこで変わったかを問わずに拾いたいときは、[player_counter_device](../player_counter_device/README.md)を使います（[設定のしかた](../../../uefn/04_Gameplay_Platform/TeamsAsIsolationZones.md)）。

## 宣言
```verse
# Collection used to manage `team`s and `agent`s on those teams.
# Use `fort_playspace.GetTeamCollection()` to get the `team_collection` for the active experience.
fort_team_collection<native><public> := interface<epic_internal>:
    # Returns an array of all the `team`s known to this `fort_team_collection`
    GetTeams<public>()<transacts>:[]team

    # Adds `InAgent` to `InTeam`.
    # Fails if `InTeam` is not part of the `fort_team_collection`.
    AddToTeam<public>(InAgent:agent, InTeam:team)<transacts><decides>:void

    # Succeeds if `InAgent` is on `InTeam`.
    # Fails if:
    #  * `InAgent` is not on `InTeam`.
    #  * `InTeam` is not part of the `fort_team_collection`.
    IsOnTeam<public>(InAgent:agent, InTeam:team)<transacts><decides>:void

    # Returns an array of all `agent`s on `InTeam`.
    # Fails if `InTeam` is not part of the `fort_team_collection`.
    GetAgents<public>(InTeam:team)<transacts><decides>:[]agent

    # Get the `team` that `InAgent` is on.
    # Fails if `InAgent` is not on a team in this `fort_team_collection`.
    GetTeam<public>(InAgent:agent)<transacts><decides>:team

    # Returns the `team_attitude` between `Team1` and `Team2`.
    # Fails if:
    #  * `Team1` is not in this `fort_team_collection`.
    #  * `Team2` is not in this `fort_team_collection`.
    GetTeamAttitude<public>(Team1:team, Team2:team)<transacts><decides>:team_attitude

    # Returns the `team_attitude` between `Agent1` and `Agent2`.
    # Fails if:
    #  * `Agent1` is not on a team in this `fort_team_collection`.
    #  * `Agent2` is not on a team in this `fort_team_collection`.
    GetTeamAttitude<public>(Agent1:agent, Agent2:agent)<transacts><decides>:team_attitude
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetTeams` | チームの一覧を返す。 |
| `AddToTeam` | チームに入れる。別のチームからの移動にも使う。一覧に無いチームだと失敗する。 |
| `IsOnTeam` | そのチームにいれば成功する。 |
| `GetAgents` | チームにいる人を全員返す。一覧に無いチームだと失敗する。 |
| `GetTeam` | その人のチームを返す。どこにも入っていなければ失敗する。 |
| `GetTeamAttitude` | 2人、または2チームの関係を返す。 |

## 関連
- [人数をそろえるサンプル](../../../uefn/06_Samples/TeamBalance.md)
- [チームで場所を分ける](../../../uefn/04_Gameplay_Platform/TeamsAsIsolationZones.md)
