# voice_channel.IsMemberSpeaking

> 要約: `Agent` が `voice_channel` で話しているかを調べる。メンバーでない、または今話していないときは失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Chat`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4220}
# Checks to see if a given member is speaking on the `voice_channel`.
# Fails if the agent is not a member of the channel, or is not currently speaking.
IsMemberSpeaking<native><public>(Agent:agent)<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4220}`（v42.20 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `メンバーでないとき / メンバーにして登録した後（話していない状態）` → `notMember=fail add=ok member=fail`

## 例
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Report(Channel:voice_channel(has_voice_member_info), Member:agent):void =
    if (Channel.IsMemberSpeaking[Member]):
        Print("speaking")
```
