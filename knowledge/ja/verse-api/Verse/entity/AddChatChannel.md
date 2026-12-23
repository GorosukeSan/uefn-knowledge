# entity.AddChatChannel

> 要約: entity に chat_channel を付ける。結果は result(void, add_channel_error)。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Registers a `chat_channel` to the simulation this `entity` belongs to.
# Fails if the channel's `agent_group` already has more members than the channel type's limit.
# * Voice Chat Max Size = 80 participants.
# * Text Chat Max Size = 100 participants.
(Entity:entity where MemberInfo:subtype(member_info_interface)).AddChatChannel<native><public>(Channel:chat_channel(MemberInfo)):result(void, add_channel_error)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `entity` の値に対して `X.AddChatChannel(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シミュレーション entity の 1 つ目の text_channel を新しい entity に AddChatChannel（2 回、最後に外す）` → `no channel on sim entity`

## 仕様
- シミュレーション entity の text_channel を取って渡す手順は、UEFN 実機では未確認（`no channel on sim entity`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation }

member_info := class(has_voice_member_info){}

# シミュレーションにボイスチャンネルを登録する
Register(E:entity, Channel:voice_channel(member_info)):void =
    if (Sim := E.GetSimulationEntity[]):
        Result := Sim.AddChatChannel(Channel)
        if (Failure := Result.GetError[]):
            Print("AddChatChannel failed")
```
