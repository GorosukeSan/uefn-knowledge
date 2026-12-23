# fort_character.IsDownButNotOut

> 要約: `fort_character` が「ダウン状態（Down But Not Out）」なら成功する（`<decides>`）。この状態では一定時間、チームメイトが蘇生できる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Succeeds if this `fort_character` is in the 'Down But Not Out' state. In this state the character is down but can still be revived by teammates for a period of time.
IsDownButNotOut<public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `立っているときの各状態` → `falling=0 glide=0 fly=0 water=0 crouch=0 dbno=0 air=0 ground=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `fort_character` が「ダウン状態（Down But Not Out）」なら成功する（`<decides>`）。
isdownbutnotout_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Character.IsDownButNotOut[]):
                Print("IsDownButNotOut が成功した")
            else:
                Print("IsDownButNotOut が失敗した")
```
