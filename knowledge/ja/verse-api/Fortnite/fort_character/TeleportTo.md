# fort_character.TeleportTo

> 要約: `fort_character` を `Position` へテレポートし、`Rotation` のヨー角とピッチ角を適用する。位置がプレイスペース外やキャラクターが収まらない場所なら失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Teleports this `fort_character` to the provided `Position` and applies the yaw and pitch of `Rotation`. Will fail if the `Position` specified is e.g. outside of the playspace or specifies a place where the character cannot fit.
TeleportTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void

@available {MinUploadedAtFNVersion := 4400}
# Teleports this `fort_character` to the provided `Position` and applies the yaw and pitch of `Rotation`. Will fail if the `Position` specified is e.g. outside of the playspace or specifies a place where the character cannot fit.
TeleportTo<public>(Position:(/Verse.org/SpatialMath:)vector3, Rotation:(/Verse.org/SpatialMath:)rotation)<transacts><decides>:void
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Verse.org 版で 3m 前へ → 位置を読む → 元へ戻す` → `teleport=ok movedF=300.000000 back=ok`
<!-- CHK:BEGIN -->
- 確認済み（v44.00 実機、戻り値と、キャラクターの entity の位置が 2000cm 上がったこと）: `20m 上へ TeleportTo して落とす` → 成功、entity が 2000cm 上がり、落ちて元の高さへ戻った

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `fort_character` を `Position` へテレポートし、`Rotation` のヨー角とピッチ角を適用する。
teleportto_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Character.TeleportTo[vector3{Forward := 0.0, Left := 0.0, Up := 100.0}, MakeRotationFromYawPitchRollDegrees(0.0, 0.0, 0.0)]):
                Print("TeleportTo が成功した")
            else:
                Print("TeleportTo が失敗した")
```
