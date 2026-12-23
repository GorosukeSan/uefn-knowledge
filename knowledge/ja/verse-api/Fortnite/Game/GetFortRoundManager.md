# Game.GetFortRoundManager

> 要約: シミュレーションエンティティから`fort_round_manager`を返す。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Returns the round manager from the simulation entity.
(InEntity:entity).GetFortRoundManager<public>()<transacts><decides>:fort_round_manager = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.GetFortRoundManager(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シミュレーション entity と、作っただけの entity で GetFortRoundManager[]` → `fromSim=ok fromNew=fail`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# シミュレーション entity からラウンドマネージャーを取る。
getfortroundmanager_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        if (Entity := GetSimulationEntity[], RoundManager := Entity.GetFortRoundManager[]):
            Print("ラウンドマネージャーが取れた")
        else:
            Print("ラウンドマネージャーが無い")
```
