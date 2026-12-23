# fort_character.IsVulnerable

> 要約: `fort_character` がダメージを受けられる状態なら成功し、受けられなければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Succeeds if this `fort_character` can be damaged. Fails if this `fort_character` cannot be damaged.
IsVulnerable<public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `IsVulnerable → SetVulnerability(false) → 戻す` → `before=1 afterFalse=0 restored=1`
<!-- CHK:BEGIN -->
- 確認済み（v44.00 実機、IsVulnerable の値と、Damage で体力が減るか）: `無敵で Damage(10) → 戻して Damage(10)` → 無敵: IsVulnerable 失敗・体力 100 のまま（DamagedEvent は量 0 で来る）。戻した後: 体力 90・量 10

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `fort_character` がダメージを受けられる状態なら成功し、受けられなければ失敗する（`<decides>`）。
isvulnerable_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Character.IsVulnerable[]):
                Print("IsVulnerable が成功した")
            else:
                Print("IsVulnerable が失敗した")
```
