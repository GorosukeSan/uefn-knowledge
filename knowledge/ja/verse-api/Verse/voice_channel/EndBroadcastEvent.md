# voice_channel.EndBroadcastEvent

> 要約: チャンネルのメンバーが話し終えたときに通知される。話し終えた `agent` を送る `listenable(agent)` を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Chat`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4220}
# Signalled when a member of this channel stops speaking on it.
# Returns a subscribable with a payload of the `agent` that stopped speaking.
EndBroadcastEvent<public>():listenable(agent) = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4220}`（v42.20 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーをメンバーにして登録 → 0.5 秒購読した回数（声は出していない）` → `subscribed end=0`

## 例
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Watch(Channel:voice_channel(has_voice_member_info)):cancelable =
    # 話し終えたエージェントを受け取る
    Channel.EndBroadcastEvent().Subscribe(OnStopped)

OnStopped(Member:agent):void =
    Print("stopped speaking")
```
