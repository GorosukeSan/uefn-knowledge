# fort_character.GetFortLeashable

> 要約: 指定したキャラクターの現在の `fort_leashable` インターフェースを返す。取得できなければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@deprecated {Message := "Use `guard_actions_component` instead."}
# Get the current fort_leashable interface for the specified character.
(InCharacter:fort_character).GetFortLeashable<public>()<transacts><decides>:fort_leashable = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@deprecated {Message := "Use `guard_actions_component` instead."}`: 非推奨
- 拡張関数: `fort_character` の値に対して `X.GetFortLeashable(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーのキャラクターで GetFortLeashable / GetFocusInterface / GetNavigatable` → `leashable=fail focus=fail navigatable=fail`
<!-- CHK:BEGIN -->

## 注意点
- 非推奨。`guard_actions_component` を使う

## 例
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 指定したキャラクターの現在の `fort_leashable` インターフェースを返す。
getfortleashable_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Result := Character.GetFortLeashable[]):
                Print("GetFortLeashable で値が取れた")
            else:
                Print("GetFortLeashable が失敗した")
```
