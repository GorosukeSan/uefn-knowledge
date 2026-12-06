# SpatialMath.FromRotation

> 要約: 旧来の rotation と /Verse.org/SpatialMath の rotation を変換する（向きの軸の取り方が変わる）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a `rotation` from /UnrealEngine.com/Temporary/SpatialMath to a `rotation` from /Verse.org/SpatialMath.
FromRotation<public>(InRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:(/Verse.org/SpatialMath:)rotation = external {}

@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a `rotation` from /Verse.org/SpatialMath to a `rotation` from /UnrealEngine.com/Temporary/SpatialMath.
FromRotation<public>(InRotation:(/Verse.org/SpatialMath:)rotation)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 3400}`（v34.00 以降にアップロードしたプロジェクトで使える）

## 仕様
- 単位は変えない（どちらも cm、拡大率は倍率のまま）。角度の単位変換も無い（rotation は四元数のまま渡す）。
- UE は X=前・Y=右・Z=上、/Verse.org は Left / Up / Forward（LUF）。右と左が逆なので位置は Y の符号が反転する。
- 片側だけ確認（v43.12 実機）: UE の Yaw 90（右向き）→ Verse.org で `GetYawPitchRollDegrees` = (90,0,0)、前方 = (L=-1)（右）。Verse.org の Pitch 45 → UE で (0,45,0)。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `旧来の Yaw90 → Verse の rotation、Verse の Pitch45 → 旧来の rotation` → `ueYaw90->verse: ypr=(90.000000,0.000000,0.000000) fwd=(L=-1.000000,U=0.000000,F=0.000000) | versePitch45->ue: ypr=(0.000000,45.000000,0.000000) rotateX=(X=0.707107,Y=0.000000,Z=0.707107)`

## 注意点
- 軸と角度で作るときの符号の約束は逆: UE の [MakeRotation](MakeRotation.md) は左手系（+Z まわりの正の角度で +X → +Y、右へ回る）、/Verse.org の [MakeRotationRadians](../../Verse/SpatialMath/MakeRotationRadians.md) は右手系（Up まわりの正の角度で Forward → Left、左へ回る）。同じ「右へ 90 度」は UE では `MakeRotation(vector3{Z:=1.0}, +π/2)`、/Verse.org では Up まわり `-π/2`。
- 呼び方の落とし穴（両方の `using` が要る・型を修飾する）は [FromVector3](FromVector3.md)。
- 対応する型: [rotation（UE）](../rotation/README.md) / [/Verse.org の rotation](../../Verse/rotation/README.md)。

## 例
```verse
# 変換だけのファイル（両方を using し、型を全部修飾する）
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/SpatialMath }
ToVerseRot(R:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:(/Verse.org/SpatialMath:)rotation = FromRotation(R)
ToUERot(R:(/Verse.org/SpatialMath:)rotation)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = FromRotation(R)
```
