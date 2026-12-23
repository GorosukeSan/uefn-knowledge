# fort_projectile_component.GetInstigator

> 要約: このプロジェクタイルを発射した`entity`を返す。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
# The entity that fired this projectile.
GetInstigator<native><public>()<transacts><decides>:entity
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `projectile_template{} の component の既定 → SetSpeed(1000)・SetRange(3000)・SetGravity(0)・SetLifetimeAfterStop(1) → 読み返し → 負の値 → シーンに入れて 0.5 秒で動いた距離` → `default=600.000000,80000.000000,0.000000,5.000000 neg=-5.000000,-5.000000,-5.000000,-5.000000 set=1000.000000,3000.000000,0.000000,1.000000 moved0.5s=0.000000 after4.5s inScene=1 moved=0.000000 instigator=0 source=0`

## 例
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Abilities }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# このプロジェクタイルを発射した`entity`を返す。失敗することがある（`<decides>`）。
getinstigator_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_projectile_component]):
            if (Result := Comp.GetInstigator[]):
                Print("GetInstigator で値が取れた")
            else:
                Print("GetInstigator が失敗した")
```
