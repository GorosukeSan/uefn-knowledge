# fort_trace_weapon_component.IsFiring

> 要約: 撃っている最中なら成功。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Armory`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Fails if the weapon is not currently firing. Note that this could fail even if 'BeginFire' was called when the weapon is reloading for example.
IsFiring<native><public>()<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `武器 entity の fort_trace_weapon_component で IsFiring と Set〜` → `no trace weapon component`
- 片側だけ確認（v44.00 実機）: `IsFiring → BeginFire → 0.2 秒 → IsFiring → EndFire → IsFiring（持ち主なし、シーンの外 / 中）` → `offScene: firing0=0 afterBegin=0 afterEnd=0 inScene: firing0=0 afterBegin=0 afterEnd=0`（持ち主のいない武器では BeginFire しても IsFiring は成功しない）

## 例
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 撃っている最中なら成功。
isfiring_example := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Comp := Entity.GetComponent[fort_trace_weapon_component]):
            if (Comp.IsFiring[]):
                Print("IsFiring が成功した")
            else:
                Print("IsFiring が失敗した")
```
