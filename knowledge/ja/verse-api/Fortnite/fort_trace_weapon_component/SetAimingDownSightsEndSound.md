# fort_trace_weapon_component.SetAimingDownSightsEndSound

> 要約: ADS終了時に鳴らす`sound_wave`の配列を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
SetAimingDownSightsEndSound<native><public>(Val:[]sound_wave):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetAimingDownSightsEndSound(array{}) → AimingDownSightsEndSound.Length を読み返す → 戻す（シーンの外 / 中）` → `offScene: defaultLen=1 setEmptyLen=0 restoredLen=1 inScene: defaultLen=1 setEmptyLen=0 restoredLen=1 `

## 例
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# ADS終了時に鳴らす`sound_wave`の配列を設定する。
setaimingdownsightsendsound_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetAimingDownSightsEndSound(array{})
```
