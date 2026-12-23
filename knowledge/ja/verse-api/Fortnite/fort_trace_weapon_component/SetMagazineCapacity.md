# fort_trace_weapon_component.SetMagazineCapacity

> 要約: マガジン容量を`int`で設定する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
SetMagazineCapacity<native><public>(Val:int):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、代表の値と負の値をシーンの外・中の 2 つの状態で読み返し）: `SetMagazineCapacity(7)・(-3) → MagazineCapacity を読み返す → 戻す（シーンの外 / 中）` → `offScene: default=25 set7=7 setNeg=1 inScene: default=25 set7=7 setNeg=1 `

## 仕様（宣言）
- そのフィールドの `@editable_number` は最小 1・最大 1000（digest）。この範囲の外の値を `SetMagazineCapacity` に渡したときの扱いは実機では未確認。

## 例
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# マガジン容量を`int`で設定する。
setmagazinecapacity_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.SetMagazineCapacity(1)
```
