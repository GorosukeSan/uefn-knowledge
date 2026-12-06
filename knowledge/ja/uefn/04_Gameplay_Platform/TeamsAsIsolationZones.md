# チームを「場所・隔離単位」として使う

> 要約: 区画ごとにプレイヤーを隔離するために、チームを番号帯で予約して使う方法。チーム限定の音・シーケンス・ダメージ設定と組み合わせるときに使う。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- `team` は `<unique><epic_internal>` で `@editable` にできない（digest）。
- UEFN の表示上のチーム番号（1 始まり）と `GetTeams()` の添字（0 始まり）を取り違える。
- 島設定のチーム数を超える番号は使えない。
- 「元のチームを覚えて戻す」と、前提が崩れたとき（途中でラウンドが変わる、別機能もチームを変える）に戻り先が割れる。

## 解決策

### 1. 添字を用途別の番号帯で定数管理する
- 例: 0〜9 区画 A などの共通、10〜19 区画 B ごとに 1 つ。定数は 1 ファイルに集める。
- 島設定のチーム数を先に増やしておく。
- 区画の配置 ID とチームを一対一にし、未登録の区画を既存チームへ暗黙に混ぜない。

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

### 2. 戻り先は常に固定（既定チーム）
- 移したチームから戻すときは「元のチーム」ではなく固定の既定チームの添字に戻す。

### 3. チーム単位の機能と組み合わせて隔離する
- シーケンスを「Instigator's Team」再生にし、参加者を専用チームへ移すと、その参加者だけに曲を聞かせられる（→ [SequenceAndAudioDevices](SequenceAndAudioDevices.md)）。
- Team Attitude を設定しないと NPC と味方扱いになることがある。

### 4. チームの変更を Verse で拾うには player_counter_device を使う（未検証: 開閉の流れはビルドまで。カウンターの設定は片側だけ確認（v43.10 実機））
- v43.10 時点の Verse には、チームが変わったことを知らせるイベントが無い。Fortnite 標準のデバッグ機能などでチームを変えたことを拾うには、見たいチームごとに `player_counter_device` を置き、「数え始めた / 数えなくなった」を受ける。
- **「登録したプレイヤーを数える」は Intersection にする**。Union だと登録した人をチームに関係なく全員数え、開始のたびにチーム 0 の人にも反応した。Intersection（登録済み かつ 対象チーム）で意図どおりになった。参加者は Verse から Register する。
- チームの添字を使うには、島設定のチーム数がその番号以上必要。番号帯ごとにチーム設定デバイスを置き、番号と名前だけを変える（既存のデバイスと `ListClassicDeviceOptions` で比べ、ほかの設定が同じか確かめる）。
- 元のチームへ戻す必要があるなら、数えていないチームにいる間の番号を定期的に覚えておく（無ければ既定のチーム）。

### 5. チームを移すとカスタムアイテムが持ち物から消える（片側だけ確認（v43.10 実機。ログのミリ秒一致と復元処理の動作））
- 入場・退場や区画の出入りで `fort_team_collection.AddToTeam` を使ってチームを番号帯で切り替える島で、その瞬間と同じミリ秒に「アイテムを配り直した」ログが出ていた。別の場所への `TeleportTo` だけでは消えない。
- 推測される原因: Team Settings & Inventory デバイスの「獲得時の挙動 = 全てクリア」が、リスポーン時付与「いいえ」でもチーム変更時に効いた。デバイス説明は「リスポーン時付与が はい のときだけ有効」と読めるため、仕様は確かめていない（未検証）。
- 影響: 消耗品の有料アイテムが「消えた後の 0 個」で定期保存に上書きされ、実質ロストする。対策は「**チームを移す前に保存し、移した後に戻す**」ガード。復元できたときのログを残して、効いているか確かめる。
- `AddToTeam` で直接チームを移す経路は、自作の「チームを割り当てる関数」を通らないので、その関数から出す「チーム変更前」の通知が発火しない。移す前の手持ちの保存ができなかった。チーム変更の知らせを 1 か所に集約するなら、直接移す経路が無いか確かめる。
- 参加者を別チームへ移したあとに、前のチーム宛ての止め方（カメラ・曲の停止の通知）を出すと、デバイス側の「発信者のチームだけに流す」の対象から外れて止まらない → [SequenceAndAudioDevices](SequenceAndAudioDevices.md) の 8。

## アンチパターン
- 表示番号をそのまま `GetTeams()[N]` に使う。
- 島設定のチーム数を増やさずに大きい添字を使う。
- 元のチームを記録して戻す。

## 関連
- [SequenceAndAudioDevices](SequenceAndAudioDevices.md)
- [PlayerLeaveCleanup](PlayerLeaveCleanup.md)
- [SaveDataOperations](SaveDataOperations.md)
