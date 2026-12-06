# 2系統の SpatialMath（/UnrealEngine.com/Temporary と /Verse.org）の変換

> 要約: `/UnrealEngine.com/Temporary/SpatialMath`（旧 API 系。v44.00 で非推奨と告知）と `/Verse.org/SpatialMath`（Scene Graph の transform 系）は別の型。混ぜると型エラーになり、両方を using すると拡張関数が解決できないことがある。変換関数を通し、using をファイル単位で分ける。v44.00 では `vector2` / `vector2i` が `/UnrealEngine.com/Temporary/UI` に移り、UI と SpatialMath を両方 using すると vector2 の関数・演算子が 3518 になる。
> 対象: UEFN v44.00 ／ 確かさ: ビルドで確認（v44.00）

## 問題 / 背景
- Temporary 系の rotation を Scene Graph の transform に渡すと型エラー。
- 両方を同じファイルで using すると同名の型・拡張関数（例 `GetYawPitchRollDegrees`）が曖昧になり解決できないことがある。
- `fort_character.GetViewLocation` / `GetViewRotation` / `GetTransform` などは Temporary 系の型を使う。`TeleportTo`・`agent.Respawn` は v43.12 まで Temporary 系の型しか受けず、Scene Graph の transform から呼ぶには `FromVector3` / `FromRotation` で変換が必要だったが、v44.00 で `/Verse.org/SpatialMath` 版の多重定義が足された（digest（v44.00））。
- `/UnrealEngine.com/Temporary/SpatialMath` は v44.00 で非推奨と告知された（リリースノート（v44.00））。v44.00 ではどちらの型も受け付ける。v44.00 のリリースノートで、45.00 から旧型の使用に警告を出すと告知されている。

## 解決策

### 1. 変換関数を使う（新しい型を受ける版があればそちらを使う）
`SpatialMath.FromRotation(...)`, `FromTransform(...)`, `FromVector3(...)` で相互変換する。
- v44.00 では次の API に `/Verse.org/SpatialMath` 版の多重定義がある（digest（v44.00）。実行時の挙動は未検証）。変換せずにそのまま渡す。
  - `fort_character.TeleportTo` / `fort_vehicle.TeleportTo`（`Position:vector3, Rotation:rotation`）
  - `agent.Respawn(RespawnTransform:transform)`
  - `fort_character.GetGlobalViewTransform()<transacts>:transform`（視点の位置・向き。`GetViewLocation` / `GetViewRotation` の新しい型版）
  - `keyframe_delta.DeltaTransform`
```verse
# 断片
# Target は /Verse.org/SpatialMath の transform
Character.TeleportTo[Target.Translation, Target.Rotation]
```
- 新しい型の版が無い API だけ変換関数を通す。
- `FromVector3` を `(/UnrealEngine.com/Temporary/SpatialMath:)FromVector3(...)` と修飾すると解決されず 3506 になった。`using { /UnrealEngine.com/Temporary }` を書いて `SpatialMath.FromVector3(...)` と呼ぶと通った（ビルドで確認（v43.00））。

#### 新しい型の版がある API に渡す場合／旧い型しか返さない API の値を使う場合
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary }
using { /Fortnite.com/Characters }

teleport_pad_component<public> := class<final_super>(component):
    # 新しい型の版がある API（v44.00 の TeleportTo）には、変換せずにそのまま渡す
    # 戻り値: 移せたら true。呼ぶ側（トリガーの処理など）は false のときに案内を出す
    TeleportHere<public>(Agent:agent):logic =
        Target := Entity.GetGlobalTransform()
        if (Character := Agent.GetFortCharacter[], Character.TeleportTo[Target.Translation, Target.Rotation]):
            true
        else:
            false

    # 旧い型しか返さない API（GetViewLocation）は、変換してから新しい型どうしで計算する
    # 戻り値: キャラクターがいなければ false
    ViewDistance<public>(Agent:agent):?float =
        if (Character := Agent.GetFortCharacter[]):
            ViewLocation := SpatialMath.FromVector3(Character.GetViewLocation())
            option{Distance(ViewLocation, Entity.GetGlobalTransform().Translation)}
        else:
            false
```
（型チェック済み・v44.00）
- `TeleportTo` は `<decides>` なので `if` の条件で呼び、移せたかどうかを `logic` にして返す。
- **位置を読むだけなら変換は要らない。** `positional`（`fort_character` など）には `GetTransform()`（Temporary 系）のほかに `GetGlobalTransform()<transacts>:(/Verse.org/SpatialMath:)transform` があり（digest（v43.00））、Scene Graph 側の transform を直接返す。`SpatialMath.FromTransform(Character.GetTransform())` と書かない。

### 2. using をファイルで分け、境界はタプルで渡す
Temporary 系だけを using するファイルで `tuple(float, float, float)` に落とし、`/Verse.org/SpatialMath` を使うファイルで組み立てる。
```verse
# 断片
# Verse.org 側
FromXYZ<internal>(XYZ:tuple(float, float, float))<computes>:vector3 =
    vector3{Forward := XYZ(0), Left := -XYZ(1), Up := XYZ(2)}
```
軸の対応: `Forward = X`, `Left = -Y`（符号反転）, `Up = Z`。

### 3. 拡張関数が解決できないときは自前計算
前方ベクトルから yaw を計算するなど、曖昧な拡張関数に頼らない。

### 4. 両系統を受ける API もある（digest の宣言）
`SpawnParticleSystem` は `/UnrealEngine.com/Temporary/SpatialMath` と `/Verse.org/SpatialMath` の両方の vector3 のオーバーロードを持ち、cancelable を返す。止めたいなら戻り値を保持しておく。

### 5. 今後は `/Verse.org/SpatialMath` に寄せる
- 変換関数は両方向にオーバーロードされていて、引数の型で向きが決まる。Scale 用に `FromScalarVector3` がある（digest（v43.00）の宣言）。Scale に `FromVector3` を使ったときの符号の扱いは未検証なので、**Scale には `FromScalarVector3` を使う**。
- `/Verse.org/SpatialMath` には `DistanceForwardLeft`（水平距離）、`ReflectVector`、`MakeShortestRotationBetween`、`Slerp`、`GetYawPitchRollDegrees` などがある。
- 移行方針: v44.00 で `/UnrealEngine.com/Temporary/SpatialMath` は非推奨と告知され、v44.00 の間は両方の型を受け付ける（リリースノート（v44.00））。同じリリースノートで、45.00 から旧型の使用に警告を出し、永続化した vector3 の型を新しい型へ変えられるようにすると告知されている。新しいコードは `/Verse.org/SpatialMath` を基本にし、旧型は境界で変換する。保存データに旧型の vector3 を持っている場合は、公式の移行手段が案内されるまで型を変えない（→ [PersistableTypeRules](PersistableTypeRules.md)）。

### 6. ヨーの正の向きと ArcTan(Left, Forward) は逆（確認済み（v43.00））
- `ArcTan(V.Left, V.Forward)` は「前 = 0、左へ回ると正」の角度になる（LUF は右手系なので、上から見て反時計回りが正）。
- 一方 `MakeRotationFromYawPitchRollDegrees` のヨーは、v43.00 の実機では**正が右回り**だった（移動方向へ体を向ける処理で、`ArcTan(Left, Forward)` をそのまま渡すと左右に動いたときだけ逆を向き、前後は合って見えた）。
- 符号を決め打ちせず、90 度で回した前の軸で確かめて合わせる:
```verse
using { /Verse.org/SpatialMath }

yaw_helper<public> := module:
    # MakeRotationFromYawPitchRollDegrees のヨーが左回りなら 1.0、右回りなら -1.0
    YawSign<public>()<reads>:float =
        if (MakeRotationFromYawPitchRollDegrees(90.0, 0.0, 0.0).GetForwardAxis().Left >= 0.0) then 1.0 else -1.0

    # 水平の向き Dir を向くためのヨー（度）
    YawDegreesToFace<public>(Dir:vector3)<reads>:float =
        ArcTan(Dir.Left, Dir.Forward) * 180.0 / PiFloat * YawSign()

    # 呼んだ側はこの rotation をそのまま TeleportTo や SetGlobalTransform に渡す
    RotationToFace<public>(Dir:vector3)<reads>:rotation =
        MakeRotationFromYawPitchRollDegrees(YawDegreesToFace(Dir), 0.0, 0.0)
```
（型チェック済み・v44.00）
- 前後の向きは符号が逆でも同じに見えるので、確かめるときは必ず**左右**に動かす。

### 7. 入力の割り当て（Character.Move）の左右は「右が正」（確認済み（v43.00））
- input_action の 2 軸（`Character.Move` など）を `vector3` で読むと、A で `Left = -1`、D で `Left = +1` だった（UE の「右が正」のまま入る）。LUF の Left として使うときは符号を反転する。

### 8. vector2 / vector2i は `/UnrealEngine.com/Temporary/UI` にある（ビルドで確認（v44.00））
- v43.12 まで `vector2` / `vector2i` の実体は `/UnrealEngine.com/Temporary/SpatialMath` にあり、UI と両方 using しても 3518 にならなかった。v44.00 で実体が `/UnrealEngine.com/Temporary/UI` に移り、`(/UnrealEngine.com/Temporary/SpatialMath:)vector2` はその別名になった。型は同じなので、既存の値の受け渡しはそのまま通る。
- 関数・演算子は両方のモジュールに別々に定義されている。そのため **1 つのファイルで `/UnrealEngine.com/Temporary/UI` と `/UnrealEngine.com/Temporary/SpatialMath` を両方 using すると、vector2 / vector2i を引数に取る呼び出しが 3518（overload が 2 つ当たる）になる**。対象: `Distance` `DistanceSquared` `DotProduct` `Lerp` `ReflectVector` `ToString` `ToVector2` `ToVector2i` `IsAlmostEqual` `Equals`、演算子 `+` `-` `*` `/` と単項 `-`。
- 3518 にならないもの: `vector2{X := 1.0, Y := 2.0}` の作成、`.X` / `.Y` の読み取り、vector3 版の関数（`Distance(A:vector3, B:vector3)` など）。
- 直し方（どちらか）:
```verse
# 断片
# (a) vector2 しか使わないファイルは UI だけを using する（UI だけで vector2 も関数も使える）
using { /UnrealEngine.com/Temporary/UI }

# (b) 両方要るファイルでは、呼び出しを修飾する
D := (/UnrealEngine.com/Temporary/UI:)Distance(A, B)
```
- UEFN の外で動かすスタンドアロンの Verse 型チェッカー（ダイジェストを読むだけのもの）はこの 3518 を検出できない（v43.12 / v44.00 どちらのダイジェストでも OK と出る）。UEFN の BuildAll で確かめる。

## アンチパターン
- 1ファイルで両方の SpatialMath を using して型名を混在させる。
- 1ファイルで `/UnrealEngine.com/Temporary/UI` と `/UnrealEngine.com/Temporary/SpatialMath` を両方 using して vector2 の演算をする（3518）。
- `/Verse.org/SpatialMath` 版がある API（`TeleportTo`・`Respawn`）に、わざわざ旧型へ変換して渡す。
- Y 軸の符号を変換せずに Left に入れる。
- `ArcTan(Left, Forward)` の角度を、符号を確かめずに `MakeRotationFromYawPitchRollDegrees` のヨーへ渡す。前後だけ動かして「合っている」と判断する。

## 関連
- [PersistableTypeRules](PersistableTypeRules.md)
