# 2系統の SpatialMath（/UnrealEngine.com/Temporary と /Verse.org）の変換

> 要約: 位置や回転を渡したら型エラーになる、vector2の計算が3518になる、という人向けに、2系統のSpatialMathの変換と使い分けを紹介します。
> 対象: UEFN v44.00 ／ 確かさ: ビルドで確認（v44.00）

## 同じ名前でも別の型です
`/UnrealEngine.com/Temporary/SpatialMath`（旧APIの系統）と`/Verse.org/SpatialMath`（Scene Graphのtransformの系統）は、別の型です。旧い方のrotationをScene Graphのtransformに渡すと、型エラーになります。

同じファイルで両方をusingすると、同じ名前の型や拡張関数（`GetYawPitchRollDegrees`など）が曖昧になって、解決できないこともあります。そのため、変換関数を通して、usingはファイル単位で分けましょう。

`fort_character.GetViewLocation` / `GetViewRotation` / `GetTransform`などは旧い方の型を使います。`/UnrealEngine.com/Temporary/SpatialMath`は非推奨と告知されていて、v44.00ではどちらの型も受け付けます。

## 変換と使い分け

### 1. 変換関数を使う
相互の変換は、`SpatialMath.FromRotation(...)`、`FromTransform(...)`、`FromVector3(...)`です。ただ、新しい型を受ける版があるAPIなら、変換せずにそのまま渡せます。

v43.12まで、`TeleportTo`や`agent.Respawn`は旧い型しか受けなかったので、`FromVector3` / `FromRotation`での変換が必要でした。v44.00では、次のAPIに`/Verse.org/SpatialMath`版の多重定義があります。実行時の挙動はまだ確認していません。

- `fort_character.TeleportTo` / `fort_vehicle.TeleportTo`（`Position:vector3, Rotation:rotation`）
- `agent.Respawn(RespawnTransform:transform)`
- `fort_character.GetGlobalViewTransform()<transacts>:transform`（視点の位置・向き。`GetViewLocation` / `GetViewRotation`の新しい型版）
- `keyframe_delta.DeltaTransform`

```verse
# 断片
# Target は /Verse.org/SpatialMath の transform
Character.TeleportTo[Target.Translation, Target.Rotation]
```

新しい型の版が無いAPIだけ、変換関数を通してあげます。

`FromVector3`を`(/UnrealEngine.com/Temporary/SpatialMath:)FromVector3(...)`と修飾すると、解決されずに3506になりました。`using { /UnrealEngine.com/Temporary }`を書いて、`SpatialMath.FromVector3(...)`と呼ぶと通ります。

#### 新しい型を渡す場合と、旧い型しか返らない場合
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

`TeleportTo`は`<decides>`なので、`if`の条件で呼んで、移せたかどうかを`logic`で返しています。ViewDistanceの方は、旧い型の視点位置を変換してから、新しい型どうしで距離を計算します。

位置を読むだけなら、変換は要りません。`positional`（`fort_character`など）には、旧い方の`GetTransform()`があります。それとは別に`GetGlobalTransform()<transacts>:(/Verse.org/SpatialMath:)transform`もあります。Scene Graph側のtransformをそのまま返してくれるので、`SpatialMath.FromTransform(Character.GetTransform())`と書かなくて大丈夫です。

### 2. usingをファイルで分けて、境界はタプルで渡す
旧い方だけをusingするファイルで`tuple(float, float, float)`に落として、`/Verse.org/SpatialMath`を使うファイルで組み立てます。

```verse
# 断片
# Verse.org 側
FromXYZ<internal>(XYZ:tuple(float, float, float))<computes>:vector3 =
    vector3{Forward := XYZ(0), Left := -XYZ(1), Up := XYZ(2)}
```

軸の対応は、`Forward = X`、`Left = -Y`（符号反転）、`Up = Z`です。Yの符号を反転せずにLeftへ入れないように気を付けてください。

### 3. 拡張関数が解決できないとき
前方ベクトルからyawを計算するなどして、曖昧な拡張関数には頼らないようにします。

### 4. 両方を受けるAPIもあります
`SpawnParticleSystem`は、両方の系統のvector3のオーバーロードを持っていて、cancelableを返します。止めたい場合は、戻り値を持っておいてください。

### 5. これからは`/Verse.org/SpatialMath`に寄せる
変換関数は両方向にオーバーロードされていて、引数の型で向きが決まります。Scale用には`FromScalarVector3`があります。Scaleに`FromVector3`を使ったときの符号の扱いは未検証なので、Scaleには`FromScalarVector3`を使ってください。

`/Verse.org/SpatialMath`には、`DistanceForwardLeft`（水平距離）、`ReflectVector`、`MakeShortestRotationBetween`、`Slerp`、`GetYawPitchRollDegrees`などがあります。

新しいコードは新しい方を基本にして、旧い型は境界で変換しましょう。保存データに旧い型のvector3を持っている場合は、v44.10の時点では型を変えないでください（[PersistableTypeRules](PersistableTypeRules.md)）。

### 6. ヨーの正の向きは`ArcTan(Left, Forward)`と逆
`ArcTan(V.Left, V.Forward)`は、「前 = 0、左へ回ると正」の角度になります。LUFは右手系なので、上から見て反時計回りが正です。

ところが、`MakeRotationFromYawPitchRollDegrees`のヨーは、v43.00の実機では正が右回りでした。移動方向へ体を向ける処理で角度をそのまま渡すと、左右に動いたときだけ逆を向き、前後は合って見えます。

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

符号は決め打ちせず、90度回した前の軸を見て合わせています。前後の向きは符号が逆でも同じに見えるので、確かめるときは必ず左右に動かしてください。

### 7. `Character.Move`の左右は右が正
input_actionの2軸（`Character.Move`など）を`vector3`で読むと、Aで`Left = -1`、Dで`Left = +1`でした。UEの「右が正」のまま入ってくるので、LUFのLeftとして使うときは符号を反転します。

### 8. vector2 / vector2iは`/UnrealEngine.com/Temporary/UI`にある
v43.12まで、`vector2` / `vector2i`の実体は`/UnrealEngine.com/Temporary/SpatialMath`にあり、UIと両方usingしても3518になりませんでした。v44.00で実体が`/UnrealEngine.com/Temporary/UI`に移り、`(/UnrealEngine.com/Temporary/SpatialMath:)vector2`はその別名です。型は同じなので、値の受け渡しはそのまま通ります。

ただし、関数と演算子は両方のモジュールに別々に定義されています。そのため、1つのファイルで両方をusingすると、vector2 / vector2iを引数に取る呼び出しが3518（overloadが2つ当たる）になります。

対象は`Distance` `DistanceSquared` `DotProduct` `Lerp` `ReflectVector` `ToString` `ToVector2` `ToVector2i` `IsAlmostEqual` `Equals`と、演算子`+` `-` `*` `/`、単項`-`です。`vector2{X := 1.0, Y := 2.0}`の作成、`.X` / `.Y`の読み取り、`Distance(A:vector3, B:vector3)`のようなvector3版の関数は3518になりません。

```verse
# 断片
# (a) vector2 しか使わないファイルは UI だけを using する（UI だけで vector2 も関数も使える）
using { /UnrealEngine.com/Temporary/UI }

# (b) 両方要るファイルでは、呼び出しを修飾する
D := (/UnrealEngine.com/Temporary/UI:)Distance(A, B)
```

直し方は、このどちらかです。vector2しか使わないファイルならUIだけをusingして、両方要るファイルでは呼び出しを修飾します。

UEFNの外で動かす、ダイジェストを読むだけのスタンドアロンのVerse型チェッカーは、この3518を検出できません。v43.12とv44.00どちらのダイジェストでもOKと出るので、UEFNのBuildAllで確かめてください。

### 9. 移行ガイドの要点
公式の「SpatialMath migration guide」の内容をまとめます。ここは実機ではまだ確認していません。

旧い型を受けるEpicの関数は新しい型も受け付けるので、v44.00からは1ファイルずつ移行できます。座標系は、旧が左手系（X前・Y右・Z上）、新が右手系（Forward・Left・Up）です。変えるのはLeft = -Yの符号で、位置・方向・オフセットは反転し、スケールなど向きの無い量は反転しません。

注意が必要なのは次の2つです。
- 永続化したvector3は型を変えないでください。v44.00で新しい型に変えると、V3645（公開済みの定義と型が合わない）で失敗します。旧い型のままなら今まで通り読み書きできます。
- `@editable`のvector3を新しい型にすると、エディターで設定した値がリセットされます。先に値を控えておいて、移行後に入れ直してあげましょう。

rotation / transformはもともとpersistableではなく、vector2 / vector2iは別名なので、変更は要りません。

| 旧 | 新 |
|---|---|
| `Rot.RotateVector(V)` | `V * Rot`（逆回転は`V * Rot.Invert()`） |
| `A.RotateBy(B)` | `A * B`（Aが先。逆は`A * B.Invert()`） |
| `TransformVector(T, V)` | `V * T`（NoScale版は`V * T.Rotation + T.Translation`） |
| `DistanceXY` / `LengthXY`系 | `DistanceForwardLeft` / `LengthForwardLeft`系 |
| `CrossProduct` | 同じ結果が欲しければ`CrossProductLeftHanded`（新の`CrossProduct`は右手系） |
| `MakeRotation(Axis, Rad)` | `MakeRotationRadians` / `MakeRotationDegrees`（角度の符号が鏡像になる） |
| `GetYawPitchRollDegrees()[0]` | 戻りが`tuple(float, float, float)`になるので`(0)`で読む |
| `GetLocalForward` / `GetLocalRight` / `GetLocalUp` | `GetForwardAxis()` / `-GetLeftAxis()` / `GetUpAxis()` |
| `MakeShortestRotationBetween(RotA, RotB)` | `RotA.Invert() * RotB`（vector3版は名前のまま） |

回転の式を手で書き換えた場合は、回転の順序をゲーム内で確かめてください。

新しい型の多重定義は、1の一覧のほかに`SpawnProp`、`SpawnParticleSystem`、デバッグ描画（`DrawLine` / `DrawBox` / `DrawSphere`など）、`MakeNavigationTarget`にもあります。また、`creative_object.GetTransform()`は`GetGlobalTransform()` / `SetGlobalTransform()`に、`keyframe_delta`の`DeltaLocation` / `DeltaRotation` / `DeltaScale`は`DeltaTransform`にまとまります。`creative_object`の`TeleportTo[Position, Rotation]`と`MoveTo(Position, Rotation, Time)`の新しい型版は、v44.10の時点ではありません。

境界の変換は、次の4つを使います。移行が終わったら、変換の呼び出しと旧いusingは消してください。
- `FromVector3`（位置・方向。Leftを反転）
- `FromScalarVector3`（スケールなど。反転しない）
- `FromRotation`
- `FromTransform`

両方のモジュールを1ファイルで使うと、`vector3` `rotation` `transform`の名前が曖昧になります。1ファイル1モジュールにして境界で変換しましょう。どうしても両方使う場合は完全修飾します（`vector3{}`のリテラルも修飾が要ります）。

新しいプロジェクトなら、3Dは`/Verse.org/SpatialMath`、UI用の2Dは`/UnrealEngine.com/Temporary/UI`だけを使うのがオススメです。

## 確認したこと
- ビルドで確認（v43.00）: 1の`FromVector3`の修飾で3506になること。
- ビルドで確認（v44.00）: 8のvector2の場所と3518。
- 確認済み（v43.00）: 6のヨーの向きと、7の`Character.Move`の左右（実機）。
- digestの宣言: 新しい型版の多重定義（v44.00）、`GetGlobalTransform`（v43.00）、`SpawnParticleSystem`の両対応、`FromScalarVector3`（v43.00）。非推奨の告知はv44.00のリリースノートです。
- 公式ドキュメント: 9の移行ガイド（2026-12時点）。
- 未検証: 新しい型版の実行時の挙動、Scaleに`FromVector3`を使ったときの符号、9の内容（実機）。

## 関連
- [PersistableTypeRules](PersistableTypeRules.md)
