# Social.GetLocalParty

> 要約: `InPlayer` が属するパーティの情報を `agent_group_interface(party_member_info)` で返す。プレイヤーは最低でも自分1人のパーティに属する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Social`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4210}
# Returns the party context for `InPlayer`.
# Filters by the simulation_entity owning this player.
# A player is always in a party of at least 1 (themselves).
(InPlayer:player).GetLocalParty<native><public>()<reads>:agent_group_interface(party_member_info)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4210}`（v42.10 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `player` の値に対して `X.GetLocalParty(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーの GetLocalParty().GetMemberMap()` → `members=1 includesSelf=true`

## 例
```verse
using { /UnrealEngine.com/Social }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

PartySize(Player:player)<reads>:int =
    # プレイヤーのパーティのメンバー数
    Player.GetLocalParty().GetMemberMap().Length
```
