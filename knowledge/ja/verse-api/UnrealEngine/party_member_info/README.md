# party_member_info

> 要約: パーティのメンバー1人分の情報です。今は中身が無く、[Social](../Social/README.md)の`GetLocalParty()`の戻り値の型にだけ出てきます（v44.10）。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Social`

## 使い方
`GetMemberMap()`のキーが`agent`で、値がこの型です。だれがいるかを知りたいだけなら、キーのほうを使います。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Social }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

PartyMembers(Player:player):[]agent =
    for (Member -> Info : Player.GetLocalParty().GetMemberMap()):
        Member
```

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4210}
# Per-member info for party members. Can be extended with additional fields in future versions.
party_member_info<native><public> := class<epic_internal>(member_info_interface):
```

## 関連
- [Social](../Social/README.md)
- [agent_group_interface](../../Verse/agent_group_interface/README.md)
