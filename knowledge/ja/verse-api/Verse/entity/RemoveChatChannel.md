# entity.RemoveChatChannel

> 要約: entity から chat_channel を外す。結果は result(void, remove_channel_error)。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Deregisters a `chat_channel` from the simulation this `entity` belongs to.
(Entity:entity where MemberInfo:subtype(member_info_interface)).RemoveChatChannel<native><public>(Channel:chat_channel(MemberInfo)):result(void, remove_channel_error)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `entity` の値に対して `X.RemoveChatChannel(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `付いていない channel を RemoveChatChannel → AddChatChannel してから RemoveChatChannel` → `no channel on sim entity`

## 仕様
- 付いていないチャンネルを外したときの結果は、UEFN 実機では未確認（`no channel on sim entity`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation }

member_info := class(has_voice_member_info){}

# シミュレーションからボイスチャンネルを外す
Unregister(E:entity, Channel:voice_channel(member_info)):void =
    if (Sim := E.GetSimulationEntity[]):
        Result := Sim.RemoveChatChannel(Channel)
        if (Failure := Result.GetError[]):
            Print("RemoveChatChannel failed")
```
