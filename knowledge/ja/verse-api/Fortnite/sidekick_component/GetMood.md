# sidekick_component.GetMood

> 要約: サイドキックの現在のムード（`sidekick_mood`）を返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# Get the Sidekick's current mood.
GetMood<public>()<reads>:sidekick_mood
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

getmood_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Sidekick := Entity.GetComponent[sidekick_component]):
            case (Sidekick.GetMood()):
                sidekick_mood.Combat => Print("戦闘中")
                _ => Print("戦闘中ではない")
```
