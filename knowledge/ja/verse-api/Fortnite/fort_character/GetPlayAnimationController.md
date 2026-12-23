# fort_character.GetPlayAnimationController

> 要約: 指定したキャラクターの `play_animation_controller` を返す。取得できなければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Get the play_animation_controller for the specified character.
(InCharacter:fort_character).GetPlayAnimationController<native><public>()<transacts><decides>:play_animation_controller
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `fort_character` の値に対して `X.GetPlayAnimationController(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーの GetPlayAnimationController[]` → `ok`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 指定したキャラクターの `play_animation_controller` を返す。
getplayanimationcontroller_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Result := Character.GetPlayAnimationController[]):
                Print("GetPlayAnimationController で値が取れた")
            else:
                Print("GetPlayAnimationController が失敗した")
```
