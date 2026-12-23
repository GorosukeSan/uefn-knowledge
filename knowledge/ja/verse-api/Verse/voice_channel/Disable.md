# voice_channel.Disable

> 要約: ユーザーがこのチャンネルで通信できないようにする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Chat`

## 宣言
```verse
# Disables users from communicating on the channel.
Disable<override><native>():void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddChatChannel で登録した voice_channel を Disable（その後 Enable して登録解除）` → `add=ok default=on afterDisable=off listed=2 remove=ok`

## 例
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Close(Channel:voice_channel(has_voice_member_info)):void =
    Channel.Disable()
```
