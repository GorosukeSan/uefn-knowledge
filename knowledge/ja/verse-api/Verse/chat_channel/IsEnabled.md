# chat_channel.IsEnabled

> 要約: チャットチャンネルが有効なら成功する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Chat`

## 宣言
```verse
IsEnabled<override>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `voice_channel を chat_channel 型の変数に入れて 既定 → Disable → Enable` → `default=on afterDisable=off afterEnable=on`

## 例
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Report(Channel:chat_channel(member_info_interface)):void =
    if (Channel.IsEnabled[]):
        Print("channel is open")
    else:
        Print("channel is closed")
```
