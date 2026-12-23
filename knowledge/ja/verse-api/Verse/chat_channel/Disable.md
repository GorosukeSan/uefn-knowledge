# chat_channel.Disable

> 要約: チャットチャンネルを無効にする（`enableable` の実装）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Chat`

## 宣言
```verse
Disable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `chat_channel 型の変数で Disable → voice_channel 側から IsEnabled` → `afterDisable base=off asVoice=off`

## 仕様
- 引数なし。

## 例
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Close(Channel:chat_channel(member_info_interface)):void =
    Channel.Disable()
```
