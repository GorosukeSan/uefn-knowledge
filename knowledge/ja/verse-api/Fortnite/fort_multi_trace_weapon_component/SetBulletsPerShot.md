# fort_multi_trace_weapon_component.SetBulletsPerShot

> 要約: 1回の射撃で発射される弾数を設定する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
SetBulletsPerShot<native><public>(Val:int):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `shotgun_template{} の BulletsPerShot の既定 → Set 5・0・-3・50 → 読み返し → 戻す` → `default=12 set5=5 set0=1 set-3=1 set50=20 restored=12`

## 仕様（宣言）
- そのフィールドの `@editable_number` は最小 1・最大 20（digest）。

## 例
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 1回の射撃で発射される弾数を設定する。
setbulletspershot_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_multi_trace_weapon_component]):
            Comp.SetBulletsPerShot(1)
```
