# 床と壁に沿って走るスキャンの波（深度を読む球の膜）

> 要約: ソナーや衝撃波のような光の輪を床や壁に沿って走らせたいのに、Verseから位置を渡せなくて困るときの作り方です。深度を読む半透明の球を、プレイヤーごとに広げます。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（エディタの撮影。Verse 側はビルドが通るまで。実機の動き・見た目・負荷は未確認）

## ポストプロセスでは位置を渡せない

スキャンやソナーの波は、見た目だけならポストプロセス（PP）の材質で作れます。ただ、v44.00のdigestを見ても、VerseからPP材質へ中心の座標を渡す方法がありません。MPCをVerseから書くAPIもなく、`post_process_device`は人ごとのブレンドはできても、位置は渡せません。

床や壁の材質に式を入れる手もありますが、この場合はレベルの全部の材質を差し替えることになります。そこで、球のメッシュを広げて波に見せます。

## 作り方

### 1. 深度を読む半透明の球をプレイヤーごとに広げる

内側を向いた半径100 cmの球のメッシュを中心に置いて、拡大していきます。材質はTranslucent・Unlit・`disable_depth_test = true`・片面です。内側の面だけにすると、カメラが球の中でも外でも、球にかかる画素が1回だけ塗られます。

材質の中では、画素の奥にある物のワールド座標を深度から戻します。

- `視線 D = −CameraVectorWS`、`カメラの前 F = Transform(View→World, (0,0,1))`
- `P = WorldPosition + D × (SceneDepth − PixelDepth) / dot(D, F)`

`CameraPositionWS`から割り算で戻す式と違って、こちらは平行投影でも崩れない式です。ただ、平行投影での実際の見え方はまだ確認していません。

メッシュは当たり判定と検索を切ってください（`Collidable = false`、`Queryable = false`）。

### 2. 波の半径は球の拡大率から読む。時間は渡さない

```verse
# 断片: Film は内向きの球のメッシュ component、Wave は新しい entity、Owner はシーンにある entity
Motion := keyframed_movement_component{Entity := Wave}
Wave.AddComponents(array{Film, Motion})
Wave.SetPresentableToPlayers(option{array{Viewer}})   # シーンに入れる前に、見せる相手を決める
Owner.AddEntities(array{Wave})
Wave.SetGlobalTransform(StartPose)                    # 拡大率 StartScale で中心に置く
Spread := keyframed_movement_delta:
    Transform := Growth                               # Scale = 単位 × (EndScale − StartScale)
    Duration := Range / Speed
    Easing := linear_easing_function{}
Motion.SetKeyframes(array{Spread}, oneshot_keyframed_movement_playback_mode{})
Motion.Play()
```

球をシーンに入れて、始めの大きさから終わりの大きさまで広げるところです。`AddEntities`より先に`SetPresentableToPlayers`で見せる相手を決めています。動かすのは`keyframed_movement_component`のoneshotなので、Verseは始めと終わりを決めるだけで、毎フレーム材質を書き換えなくて済みます。

デルタのScaleは足し算なので、`終わりの倍率 − 始めの倍率`を入れてあげます。波を等速にしたい場合は`linear_easing_function`を使います。

材質側では、半径を`R = length(Transform(Local→World, (97,0,0)))`で出します。この変換は拡大率を含むので、球が広がればRも大きくなります。球は多角形なので、100より少し内側の97を波の先頭にして、面の角で波が欠けるのを防ぎます。

### 3. 模様の作り方

通り過ぎた所は`behind = R − length(P − 中心)`で分かります。0以上なら、もう波が通った場所です。

先頭の線は`saturate(1 − behind/90)²`、尾は`saturate(1 − behind/1400)²`です。どちらも`saturate(behind/8)`を掛けて、波の外へ漏れないようにします。

面の向きは`N = normalize(cross(ddx P, ddy P))`で取ります。`|N.z|`が大きい所（床）には、中心を囲む等間隔の輪と1 mの升目を出します。小さい所（壁）には高さの線を出します。

遠くでちらつかないように、線の太さは`max(2.5, SceneDepth × 0.0016)`にします。波は最大半径に近づくほど`1 − (R/最大)³`で弱めます。カメラのすぐ前（60〜120 cm）は消して、手や武器に模様が乗らないようにします。

この形で、ピクセルシェーダーは247命令です（v44.00のエディタの統計）。

### 4. 見つけた物の演出は、同じ速さの遅れで合わせる

波が届いた瞬間に敵やアイテムを光らせたい場合は、対象ごとに`距離 ÷ 波の速さ`だけ待ってから、壁越しの表示やUIの点を出します。距離は波と同じ中心（足元）から測ってください。

待っている間に、次のスキャンが始まることもあります。スキャンに番号を付けておいて、今の番号と違っていたら何もしないようにします。

#### 使用例: 球を広げて、届くころに知らせる

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# 膜のメッシュの作り方だけを派生に任せる
scan_wave_component := class<abstract><final_super>(component):
    @editable
    StartScale:float = 0.5

    @editable
    EndScale:float = 30.0

    @editable
    Speed:float = 1500.0

    var ScanNumber:int = 0

    MakeFilm<protected>(Owner:entity):mesh_component

    Scan(Viewer:player):void =
        set ScanNumber += 1
        spawn{RunWave(Viewer)}

    RunWave<private>(Viewer:player)<suspends>:void =
        Center := Entity.GetGlobalTransform().Translation
        Wave := entity{}
        Motion := keyframed_movement_component{Entity := Wave}
        Film := MakeFilm(Wave)
        set Film.Collidable = false
        set Film.Queryable = false
        Wave.AddComponents(array{Film, Motion})
        Wave.SetPresentableToPlayers(option{array{Viewer}})
        Entity.AddEntities(array{Wave})
        defer:
            Wave.RemoveFromParent()
        StartPose := transform:
            Translation := Center
            Scale := vector3{Forward := StartScale, Left := StartScale, Up := StartScale}
        Wave.SetGlobalTransform(StartPose)
        Difference := EndScale - StartScale
        # 半径 100 cm の球なので、進む距離は 拡大率の差 × 100
        Duration := Difference * 100.0 / Speed
        Spread := keyframed_movement_delta:
            Transform := transform:
                Scale := vector3{Forward := Difference, Left := Difference, Up := Difference}
            Duration := Duration
            Easing := linear_easing_function{}
        Motion.SetKeyframes(array{Spread}, oneshot_keyframed_movement_playback_mode{})
        Motion.Play()
        Sleep(Duration)

    # 波が届くころに合図する。届かない距離の物と、次のスキャンが始まっていた場合は何もしない
    RevealWhenReached(Target:entity)<suspends>:void =
        Started := ScanNumber
        Center := Entity.GetGlobalTransform().Translation
        TargetDistance := Distance(Center, Target.GetGlobalTransform().Translation)
        if (TargetDistance <= EndScale * 100.0):
            Sleep(Max(0.0, TargetDistance - StartScale * 100.0) / Speed)
            if (Started = ScanNumber):
                Print("found")
```

球のメッシュは生成されるクラスなので、`MakeFilm`を継承先で書きます（`SM_X{Entity := Owner}`の形です）。`Scan`で波を出し、見つける対象ごとに`spawn{RevealWhenReached(Target)}`を呼びます。膜は広がりながら人に重なるので、当たり判定と検索を切っています。材質側の設定は1と2のとおりで、実機の動きは確かめていません。

## やりがちな失敗

- 外向きの球を使うと、カメラが中に入ったときに波が消えてしまいます。
- 半径をVerseから毎フレーム材質へ書くのは避けてください。
- `AddEntities`の後で見せる相手を絞ると、一瞬だけ全員に映るおそれがあります。

## 確認したこと
- 片側だけ確認（v44.00）: エディタの撮影で確かめた内容です。Verse側はビルドが通るところまでで、実機の動き・見た目・負荷は未確認です。
- 未検証: 平行投影での見え方。

## 関連
- [PostProcessAndScreenEffects](PostProcessAndScreenEffects.md)
- [MaterialParametersFromVerse](MaterialParametersFromVerse.md)
- [02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)
