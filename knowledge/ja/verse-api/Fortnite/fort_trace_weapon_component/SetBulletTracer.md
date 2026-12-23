# fort_trace_weapon_component.SetBulletTracer

> 要約: 弾道（トレーサー）の演出に使う`?particle_system`を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
SetBulletTracer<native><public>(Val:?particle_system):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetBulletTracer(false) → BulletTracer を読み返す → 戻す（シーンの外 / 中）` → `offScene: default=1 setFalse=0 inScene: default=1 setFalse=0 `

## 例
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 弾道（トレーサー）の演出に使う`?particle_system`を設定する。
setbullettracer_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetBulletTracer(false)
```
