# fort_trace_weapon_component.EndFire

> 要約: 武器の発射を終了する。使用者が発射入力を離した状態と同じ。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Ends firing the weapon, as if the wielder had released the fire input.
EndFire<native><public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `IsFiring → BeginFire → 0.2 秒 → IsFiring → EndFire → IsFiring（持ち主なし、シーンの外 / 中）` → `offScene: firing0=0 afterBegin=0 afterEnd=0 inScene: firing0=0 afterBegin=0 afterEnd=0`（持ち主のいない武器では BeginFire しても IsFiring は成功しない）

## 例
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 武器の発射を終了する。使用者が発射入力を離した状態と同じ。
endfire_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            Comp.EndFire()
```
