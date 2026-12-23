# roly_poly.GetTransform

> 要約: ローリーポリーのトランスフォームを返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the transform of the Roly Poly
GetTransform<override>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 確認済み（v44.00 実機、UnrealEngine 側と Verse 側の GetTransform が軸を読み替えて一致し、スポナーの位置とも一致）: `SetFrightened(true) → 3 秒 → SetFrightened(false) → 3 秒: FrightenEvent・SootheEvent（スポナー側）と GetTransform（スポナーの近くか）→ Dismiss → GetActiveRolyPoly` → `roly=(6600.000000,4200.000000,22.928784) spawner=(6600.000000,4200.000000,0.000000) old=(6600.000000,4200.000000,22.928784) verse=(L=-4200.000000,U=22.928784,F=6600.000000) | after true ev=fright | after false ev=fright,soothe | disable active=0`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

gettransform_example := class(creative_device):
    @editable
    Spawner:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Spawner.Spawn()
        if (Poly := Spawner.GetActiveRolyPoly[]?):
            Transform := Poly.GetTransform()
            Print("位置 X={Transform.Translation.X}")
```
