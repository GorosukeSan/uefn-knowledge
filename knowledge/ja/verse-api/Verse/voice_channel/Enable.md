# voice_channel.Enable

> 要約: ユーザーがこのチャンネルで通信できるようにする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Chat`

## 宣言
```verse
# Allows users to communicate on the channel.
Enable<override><native>():void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `登録済みの voice_channel を Disable → Enable` → `add=ok afterDisable=off afterEnable=on remove=ok`

## 例
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

vinfo := class(has_voice_member_info):
    var CanBroadcast<override>:logic = true

# 無効なら有効にする
EnsureOn(C:voice_channel(vinfo)):void =
    if (not C.IsEnabled[]):
        C.Enable()
```
