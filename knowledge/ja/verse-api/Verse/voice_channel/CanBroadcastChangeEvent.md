# voice_channel.CanBroadcastChangeEvent

> 要約: チャンネルの枠を持つメンバーの `CanBroadcast` が変わったときに通知される。メンバーと新しい `CanBroadcast` の値を送る `listenable` を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Chat`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4220}
# Signalled when a member's `CanBroadcast` changes while they hold one of the channel's slots.
# Returns a subscribable with a payload of the member and their new `CanBroadcast` value.
CanBroadcastChangeEvent<public>():listenable(tuple(agent, logic)) = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4220}`（v42.20 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `登録後に member info の CanBroadcast を false にする / 既定の info で入れ直す → イベント回数と値` → `afterSetVar=1(false) afterReAdd=1(false)`

## 例
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Watch(Channel:voice_channel(has_voice_member_info)):cancelable =
    Channel.CanBroadcastChangeEvent().Subscribe(OnChanged)

OnChanged(Change:tuple(agent, logic)):void =
    Member := Change(0)
    if (Change(1)?):
        Print("can broadcast")
    else:
        Print("muted")
```
