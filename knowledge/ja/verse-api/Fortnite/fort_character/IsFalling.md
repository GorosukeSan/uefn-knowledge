# fort_character.IsFalling

> 要約: `fort_character` が落下状態なら成功する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Succeeds if this `fort_character` is in falling locomotion state.
IsFalling<public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、止まっているときと落下中、IsInAir・IsOnGround と一致）: `立っているとき / 20m 上へ TeleportTo して 0.3 秒後 の各状態` → `rest: falling=0 glide=0 fly=0 water=0 crouch=0 dbno=0 air=0 ground=1 | 20m up after 0.3s: falling=1 glide=0 fly=0 water=0 crouch=0 dbno=0 air=1 ground=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `fort_character` が落下状態なら成功する（`<decides>`）。
isfalling_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Character.IsFalling[]):
                Print("IsFalling が成功した")
            else:
                Print("IsFalling が失敗した")
```
