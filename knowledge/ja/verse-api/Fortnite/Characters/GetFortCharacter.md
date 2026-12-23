# Characters.GetFortCharacter

> 要約: `InAgent` の `fort_character` を返す。`fort_character` でなければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Returns the `fort_character` for `InAgent`. Fails if `InAgent` is not a `fort_character`.
(InAgent:agent).GetFortCharacter<native><public>()<transacts><decides>:fort_character
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `agent` の値に対して `X.GetFortCharacter(...)` と呼ぶ

## 実機での挙動
- 確認済み（v44.00 実機、同じ相手から 2 回取った character の一致と、逆向きの GetAgent の一致）: `P.GetFortCharacter[] を 2 回 → 同じ物か・GetAgent が P か・IsActive → 普通の entity には無い（agent だけ）` → `same=1 agentIsP=1 active=1 players=1`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# agent から fort_character を取る。キャラクターが無い（リスポーン待ちなど）と失敗する。
getfortcharacter_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            Print("キャラクターを取れた")
        else:
            Print("キャラクターがいない")
```
