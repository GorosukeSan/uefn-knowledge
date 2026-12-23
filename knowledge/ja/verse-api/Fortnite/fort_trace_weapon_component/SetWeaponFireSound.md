# fort_trace_weapon_component.SetWeaponFireSound

> 要約: 発射時に鳴らす`sound_wave`の配列を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
SetWeaponFireSound<native><public>(Val:[]sound_wave):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetWeaponFireSound(array{}) → WeaponFireSound.Length を読み返す → 戻す（シーンの外 / 中）` → `offScene: defaultLen=3 setEmptyLen=0 restoredLen=3 inScene: defaultLen=3 setEmptyLen=0 restoredLen=3 `

## 例
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 発射時に鳴らす`sound_wave`の配列を設定する。
setweaponfiresound_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetWeaponFireSound(array{})
```
