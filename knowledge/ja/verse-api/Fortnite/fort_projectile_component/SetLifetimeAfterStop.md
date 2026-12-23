# fort_projectile_component.SetLifetimeAfterStop

> 要約: プロジェクタイルが停止した後に残る寿命を`float`で設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
SetLifetimeAfterStop<native><public>(Val:float):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `projectile_template{} の component の既定 → SetSpeed(1000)・SetRange(3000)・SetGravity(0)・SetLifetimeAfterStop(1) → 読み返し → 負の値 → シーンに入れて 0.5 秒で動いた距離` → `default=600.000000,80000.000000,0.000000,5.000000 neg=-5.000000,-5.000000,-5.000000,-5.000000 set=1000.000000,3000.000000,0.000000,1.000000 moved0.5s=0.000000 after4.5s inScene=1 moved=0.000000 instigator=0 source=0`

## 例
```verse
using { /Fortnite.com/Abilities }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# プロジェクタイルが停止した後に残る寿命を`float`で設定する。
setlifetimeafterstop_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_projectile_component]):
            Comp.SetLifetimeAfterStop(1.0)
```
