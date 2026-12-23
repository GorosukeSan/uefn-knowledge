# voice_channel.IsEnabled

> 要約: 誰かがこのチャンネルで通信できる状態なら成功する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Chat`

## 宣言
```verse
# Returns if any user can communicate on the channel.
IsEnabled<override><native>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `登録していない voice_channel で 既定 → Disable → Enable` → `default=on afterDisable=off afterEnable=on`

## 例
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Report(Channel:voice_channel(has_voice_member_info)):void =
    if (Channel.IsEnabled[]):
        Print("channel is open")
    else:
        Print("channel is closed")
```
