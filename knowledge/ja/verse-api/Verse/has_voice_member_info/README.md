# has_voice_member_info

> 要約: `voice_channel` の権限などを指定するインターフェース（`member_info_interface` を継承）。配信可否 `CanBroadcast` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Chat`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Used to specify permissions and other settings for a voice_channel.
has_voice_member_info<native><public> := interface(member_info_interface):
    # Determines if the participant can send voice messages to the channel.
    # If false, the participant can still hear those who are broadcasting and see users in the social overlay panel.
    var CanBroadcast<public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CanBroadcast` | `var CanBroadcast<public>:logic = external {}` | Determines if the participant can send voice messages to the channel. If false, the participant can still hear those who are broadcasting and see users in the s |

## 例
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

voice_info := class(has_voice_member_info):
    var CanBroadcast<override>:logic = true

# 聞くだけの参加者として追加する
AddListener(G:agent_group(voice_info), A:agent):void =
    G.AddMember(A, voice_info{CanBroadcast := false})

# 参加済みの人から送信権を外す
Silence(G:agent_group(voice_info), A:agent):void =
    if (I := G.GetMemberMap()[A]):
        set I.CanBroadcast = false
```
