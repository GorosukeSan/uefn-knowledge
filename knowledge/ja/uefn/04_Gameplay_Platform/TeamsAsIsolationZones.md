# チームを「場所・隔離単位」として使う

> 要約: 区画ごとにプレイヤーを分けて、音や演出をその区画の人だけに届けたい。そんなときの、チームを番号帯で予約して使う方法です。
> 対象: UEFN v43.00

## ここでつまずきやすい

チームを区画の隔離に使うと、番号まわりで戸惑います。teamは`<unique><epic_internal>`なので、`@editable`にできません（digest）。

UEFNの表示上のチーム番号は1始まりですが、`GetTeams()`のインデックスは0始まりです。ここは取り違えやすいです。島設定のチーム数を超える番号も使えません。

また、「元のチームを覚えて戻す」作りにすると、途中でラウンドが変わる、別の機能もチームを変える、といったときに戻り先が食い違います。

### 1. インデックスを用途別の番号帯で定数管理する

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Teams }

team_index_default<public>:int = 0
team_index_zone_base<public>:int = 10

# <decides> なので、呼び出し側が if の条件に入れて失敗を扱う（AddToTeam は <transacts><decides>）
MoveToTeam<public>(Playspace:fort_playspace, Agent:agent, Index:int)<transacts><decides>:void =
    Teams := Playspace.GetTeamCollection().GetTeams()
    Team := Teams[Index]
    Playspace.GetTeamCollection().AddToTeam[Agent, Team]

# 呼び出し側: 区画の番号帯からチームを決めて移す
zone_team_component<public> := class<final_super>(component):
    EnterZone(Agent:agent, ZoneNumber:int):void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            if (MoveToTeam[Playspace, Agent, team_index_zone_base + ZoneNumber]) {}
            else:
                Print("チームを移せなかった（チーム数が足りない可能性）")
```

区画の番号帯からチームを決めて移すサンプルです。例えば、0〜9は区画Aなどの共通、10〜19は区画Bごとに1つ、と決めて、定数は1ファイルに集めます。島設定のチーム数は先に増やしておきましょう。

MoveToTeamは`<decides>`なので、呼ぶ側は`if`の条件に入れて失敗を扱います。チーム数が足りないと失敗します。区画の配置IDとチームは一対一にして、未登録の区画が既存のチームに混ざらないようにしてください。

### 2. 戻り先は常に固定（デフォルトチーム）

移したチームから戻すときは、「元のチーム」ではなく、固定のデフォルトチームのインデックスへ戻します。

### 3. チーム単位の機能と組み合わせて隔離する

シーケンスを「Instigator's Team」の再生にして、参加者を専用チームへ移すと、その参加者だけに曲を聞かせられます（[SequenceAndAudioDevices](SequenceAndAudioDevices.md)）。なお、Team Attitudeを設定していないと、NPCと味方扱いになることがあります。

### 4. チームの変更をVerseで拾うにはplayer_counter_deviceを使う

v43.10の時点のVerseには、チームが変わったことを知らせるイベントがありません。Fortnite標準のデバッグ機能などで変えたことも拾いたい場合は、見たいチームごとに`player_counter_device`を置きます。そして「数え始めた / 数えなくなった」を受け取ります。

「登録したプレイヤーを数える」は、Intersectionにしてください。Unionだと登録した人をチームに関係なく全員数えて、開始のたびにチーム0の人にも反応しました。Intersection（登録済み かつ 対象チーム）にすると、意図どおりになりました。参加者はVerseからRegisterします。

チームのインデックスを使うには、島設定のチーム数がその番号以上必要です。番号帯ごとにチーム設定デバイスを置いて、番号と名前だけを変えます。ほかの設定が同じかは、既存のデバイスと`ListClassicDeviceOptions`で比べて確かめます。

元のチームへ戻す必要がある場合は、数えていないチームにいる間の番号を、定期的に覚えておきます。覚えた番号が無ければ、デフォルトのチームへ戻します。

### 5. チームを移すとカスタムアイテムが持ち物から消える

`fort_team_collection.AddToTeam`でチームを移すと、カスタムアイテムが持ち物から消えることがあります（v43.10）。別の場所へのTeleportToだけでは消えません。

影響が大きいのは消耗品の有料アイテムです。「消えた後の0個」で定期保存に上書きされると、実質失われてしまいます。そこで、チームを移す前に保存し、移した後に戻すガードを入れます。復元できたときのログを残して、効いているか確かめましょう。

もう1つ、AddToTeamで直接移す経路は、自作の「チームを割り当てる関数」を通りません。その関数から出す「チーム変更前」の通知も発火しないので、通知を1か所に集めるなら、直接移す経路が無いか確かめてください。

それと、参加者を別チームへ移した後で、前のチーム宛てにカメラや曲の停止を出しても止まりません。デバイスの「発信者のチームだけに流す」の対象から外れるためです（[SequenceAndAudioDevices](SequenceAndAudioDevices.md)の7）。

### 6. 一緒に来たパーティを同じチームに入れるなら`GetLocalParty`

`/UnrealEngine.com/Social`の`Player.GetLocalParty()`は、パーティを`agent_group_interface(party_member_info)`で返します。`GetTeamCollection()`で扱うチームとは別物で、1人で来た人も自分だけのパーティに入っています。

構成員は`GetMemberMap()`で、出入りは`AddMemberEvent` / `RemoveMemberEvent`で分かります。区画やチームへ割り当てる前に構成員を見て、同じ番号へ入れてあげましょう。1人で遊んでいるときは、構成員は自分だけの1人でした（v44.00）。

### 7. チームごとのデバイスを、配列の並び順で引く

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Teams }
using { /Verse.org/Simulation }

(Items:[]t where t:type).GetElementByTeam<public>(Agent:agent, Playspace:fort_playspace)<decides><transacts>:t =
    TeamCollection := Playspace.GetTeamCollection()
    Team := TeamCollection.GetTeam[Agent]
    Index := TeamCollection.GetTeams().Find[Team]
    Items[Index]

team_teleport_device := class(creative_device):

    @editable
    Teleporters : []teleporter_device = array{}

    @editable
    Button : button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        PressSubscription := Button.InteractedWithEvent.Subscribe(SendToTeamTeleporter)
        defer:
            PressSubscription.Cancel()
        Sleep(Inf)

    # ボタンを押した人を、自分のチームのテレポーターへ送る
    SendToTeamTeleporter(Agent:agent):void =
        if (Teleporter := Teleporters.GetElementByTeam[Agent, GetPlayspace()]):
            Teleporter.Teleport(Agent)
        else:
            Print("このチームのテレポーターが無い")
```

ボタンを押した人を、自分のチームのテレポーターへ送るサンプルです。テレポーターを`@editable`の配列にチーム順で並べて、プレイヤーのチームのインデックスで取り出すので、チームの数だけ分岐を書かずに済みます。

配列の0番目が、表示上のチーム1です。要素が足りないチームでは失敗するので、そのときの扱いは呼ぶ側の`if`で決めます。

## やってしまいがちな書き方

表示の番号をそのまま`GetTeams()[N]`に使う、島設定のチーム数を増やさずに大きいインデックスを使う、元のチームを記録して戻す。この3つは避けましょう。

## 関連
- [SequenceAndAudioDevices](SequenceAndAudioDevices.md)
- [PlayerLeaveCleanup](PlayerLeaveCleanup.md)
- [SaveDataOperations](SaveDataOperations.md)
