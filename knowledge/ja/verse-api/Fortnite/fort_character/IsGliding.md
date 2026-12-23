# fort_character.IsGliding

> 要約: `fort_character` が滑空状態なら成功する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Succeeds if this `fort_character` is in gliding locomotion state.
IsGliding<public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `150m 上へ TeleportTo して 1〜5 秒後の IsGliding・IsFalling・上下の速度` → `t1:g0f1vz=-26 t2:g0f1vz=-29 t3:g0f1vz=-40 t4:g0f1vz=-40 t5:g0f0vz=0 | back: falling=0 glide=0 fly=0 water=0 crouch=0 dbno=0 air=0 ground=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `fort_character` が滑空状態なら成功する（`<decides>`）。
isgliding_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Character.IsGliding[]):
                Print("IsGliding が成功した")
            else:
                Print("IsGliding が失敗した")
```
