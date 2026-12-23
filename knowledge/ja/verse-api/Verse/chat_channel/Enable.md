# chat_channel.Enable

> 要約: チャットチャンネルを有効にする（`enableable` の実装）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Chat`

## 宣言
```verse
Enable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `voice_channel 側で Disable → chat_channel 型の変数で Enable` → `afterEnable base=on asVoice=on`

## 例
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Open(Channel:chat_channel(member_info_interface)):void =
    Channel.Enable()
```
