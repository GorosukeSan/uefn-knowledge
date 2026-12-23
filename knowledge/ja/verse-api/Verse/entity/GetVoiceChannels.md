# entity.GetVoiceChannels

> 要約: entity に付いたボイスチャンネルの一覧。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Returns the `voice_channel`s registered on the simulation this `entity` belongs to
(Entity:entity).GetVoiceChannels<native><public>()<reads>:[]voice_channel(has_voice_member_info)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `entity` の値に対して `X.GetVoiceChannels(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーとシミュレーション entity のボイス・テキストチャンネル数` → `voice=1 text=0 sim=1`

## 仕様
- UEFN 実機の記録: プレイヤーとシミュレーション entity のどちらで呼んでも同じ件数になる（`voice=1 sim=1`）。シミュレーション単位で、プレイヤーの entity で呼んでも同じシミュレーションを見る。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation }

# ボイスチャンネルの数
VoiceCount(E:entity)<reads>:int =
    E.GetVoiceChannels().Length
```
