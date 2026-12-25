# Social（モジュール）

> 要約: プレイヤーが一緒に来たパーティのメンバーを調べるモジュールです。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Social`

## 使い方
`GetLocalParty()`で受け取り、`GetMemberMap()`でメンバーを並べます。次の例は、同じパーティの人どうしなら成功します。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Social }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

IsSameParty(A:player, B:player)<reads><decides>:void =
    A.GetLocalParty().GetMemberMap()[B]
```

チーム分けの前に調べておけば、友達どうしを同じチームに入れられます。

## 動きと注意点
- 1人で来た人も、自分だけのパーティに入っています。空になることはありません。
- パーティは、島のチームとは別の物です。チームは[fort_team_collection](../../Fortnite/fort_team_collection/README.md)で調べます。

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetLocalParty`（拡張） | プレイヤーのパーティを返す |

## 関連
- [party_member_info](../party_member_info/README.md)
- [agent_group_interface](../../Verse/agent_group_interface/README.md)
- [チームで、場所ごとに対象のプレイヤーを分ける](../../../uefn/04_Gameplay_Platform/TeamsAsIsolationZones.md)
