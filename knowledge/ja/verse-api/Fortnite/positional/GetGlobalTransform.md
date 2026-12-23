# positional.GetGlobalTransform

> 要約: オブジェクトのグローバル座標系の`transform`を返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Returns the transform of the object.
GetGlobalTransform<public>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、UnrealEngine 側と Verse 側の値が、キャラクター・小道具・デバイスの 3 つで軸を読み替えて一致）: `positional として受けた 3 種類（キャラクター・小道具・デバイス）の GetTransform（X 前・Y 右・Z 上）と GetGlobalTransform（Left・Up・Forward）` → `char old=(-245.795120,3.283064,102.849460) verse=(L=-3.283064,U=102.849460,F=-245.795120) | prop old=(8600.000000,3000.000000,0.000000) verse=(L=-3000.000000,U=0.000000,F=8600.000000) | device old=(5800.000000,4200.000000,0.000000) verse=(L=-4200.000000,U=0.000000,F=5800.000000)`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /UnrealEngine.com/Temporary/Diagnostics }

getglobaltransform_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Transform := GetGlobalTransform()
        Print("グローバル位置 Left={Transform.Translation.Left}")
```
