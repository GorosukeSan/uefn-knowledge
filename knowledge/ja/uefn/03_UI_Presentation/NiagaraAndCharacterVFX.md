# Niagara とキャラクター追従 VFX（User パラメータ・リボン・追従）

> 要約: VerseからNiagaraの色や位置を変えたい、キャラに付けたエフェクトが他人から見てカクつく、というときの決まりと罠です。追従にはVisual Effect Powerupデバイスを使います。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（実機・ビルドでの記録。各項目に版を併記）

## 付け方で見え方が変わる

Verseで`particle_system_component`をキャラクターentityに付けると、他人から見てカクつく既知の不具合があります（FORT-1140319）。

実行時のUser Parameterは、entityに付ける前に書けばクライアントに届きました。また、エディタのプレビューで変えた値は、NSアセットの初期値に残ります。

## 使い方と注意点

### 1. User Parameterは生成クラスのvarとして直接書く

```verse
# 断片（NS_Beam はアセットリフレクションで生成される型）
UpdateBeam(Beam:NS_Beam, From:vector3, To:vector3):void =
    set Beam.BeamStart = From
    set Beam.BeamEnd = To
```

ビームの始点と終点を書き換えるコードです。VerseのNiagaraは`niagara_component`ではなく、アセットごとに生成される`particle_system_component`のサブクラス（`NS_X`）で、User Parameterがvarとして公開されます。

`BeamStart` / `BeamEnd`のほか、幅、色、段階なども書けます。値が変化したフレームで1回発火するintパラメータ（入場カウントなど）も使えます。プレビュー用に、意味のある既定値を入れておきましょう。

### 2. 書き換えの注意

```verse
# 断片（NS_Sparks はアセットリフレクションで生成される型）
# 呼び出し側: suspends の文脈から。例: spawn{Burst(Parent, At, Tint, 3.0)}
Burst(Parent:entity, At:transform, Tint:color, Seconds:float)<suspends>:void =
    E := entity{}
    Fx := NS_Sparks{Entity := E}
    set Fx.SparkColor = Tint      # 付ける前に書く
    set Fx.SparkCount = 40
    E.AddComponents(array{Fx})
    Parent.AddEntities(array{E})
    E.SetGlobalTransform(At)
    Sleep(Seconds)
    E.RemoveFromParent()          # 数秒後に片付ける
```

火花を出して、数秒後に片付けるコードです。生成クラスを作り、Userパラメータを書いてから`AddComponents`すると反映されます。`color`と`int`のパラメータで、色と発生数が変わりました。

付けた後（シミュレーション中）の書き換えがクライアントに複製されるかは、まだ確認していません。色や数を変えないなら、`SpawnParticleSystem(アセット, 位置, ?Rotation := ...)`で足ります。向きも`?Rotation`で合わせられました。

ほかにも次の点に気を付けてください。

- プレビューで変えた値は、保存前に初期値へ戻します。誰もいないのに演出が走る不具合の原因になりました。Verseが1, 2, 3…と書く想定のパラメータは、初期値を0にします。
- 近づくと消える場合は、BoundsをFixedからDynamicにします。
- 親のスケールが二重に掛かるので、スケールを持つVolumeなどの子にしないでください。
- 「近づくと明るくなる」のような距離で変わる演出は、マテリアル側（カメラ位置）で完結させて、Verseは関わらせません。

#### 使用例: 出して、時間が来たら止める

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Assets }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

# ボタンを押すと、その場所にエフェクトを出して、時間が来たら止める
burst_vfx_device := class(creative_device):
    @editable
    TriggerButton:button_device = button_device{}

    @editable
    Effect:particle_system

    @editable
    LifetimeSeconds:float = 3.0

    OnBegin<override>()<suspends>:void =
        Subscription := TriggerButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            Subscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        spawn{Burst()}

    Burst()<suspends>:void =
        Running := SpawnParticleSystem(Effect, TriggerButton.GetTransform().Translation)
        defer:
            Running.Cancel()
        Sleep(LifetimeSeconds)
```

User Parameterを書かないエフェクトなら、`SpawnParticleSystem`に`@editable`のアセットを渡すだけで出せます。戻り値の`cancelable`を持っておき、`defer`で`Cancel`するので、途中で打ち切られても残りません。UEFNでの再生は確かめていません。

### 3. キャラクター追従はVisual Effect Powerupデバイス

走っても付いてきて、全員に見えるのは`visual_effect_powerup_device`（自作Niagaraをソケットに付ける）です。

同じcustom Effect Exclusivity Indexを使うと、後から付けた方に置き換わります。左手と右手のように同時に付けるモノは、番号を分けましょう。また、1つのVFXパワーアップは1か所でしか使えません。

装備中だけの演出は、アイテムの`fort_item_ability_component`が持つアビリティをキャラクターentityに使って出し、装備解除でCancelする方法もあります（失敗したら`RemoveFromParent`します）。

### 4. リボン（ビーム）の作り方

- FacingがScreenだと面が裏返るので、Customにして固定ベクトルを与えます。
- パーティクルごとの乱数を使うと1本の中でねじれるので、乱数の代わりに発生時刻を使います。
- Spawnの末尾にSet Parametersを置きます。
- 未設定のSystem変数がShape Originにリンクされていると、原点に出ます。エディタのプレビューでは正常に見えるので注意してください。

### 5. 1つのNiagaraで複数の物を並べるときの消し方

1つのparticleで同じ形を何本も並べた場合、entityを親から外すだけ、`Stop()`するだけでは、出ている1本がその場に残ることがありました（同時に複数出ているとき）。

消すときは、`Stop()`、`Disable()`、`SetPresentableToPlayers`で見せる相手を空にする、親から外す、の順にします。止めるだけのときも`Stop()`の後に`Disable()`してください。もう一度出すときは`Enable()`してから`Play()`します。

この方法は、ビルドまでしか確かめていません。エフェクトは本人にしか見えず、MCPでは確認できていません。

### 6. 物理で動くpropに付いてくるNiagaraは、propに親子付けしたpropのBPに入れる

Niagaraをentityに付けて、サーバーで毎フレーム位置を合わせると、クライアントへの反映が遅れます。物理でなめらかに動く`creative_prop`から2〜3 m遅れて出ました。v43.10の時点では、`creative_prop`にentityを親子付けするAPIもありません。

代わりに、Niagaraコンポーネントを持つpropのBPを作って、レベルで動くpropに親子付けしておくと、つながって出ました。出どころは体の中心(0,0,0)で大丈夫です。

筋を大量に出すような、多数のentityを毎フレーム動かす演出は、Niagara 1つにまとめて、向きが大きく変わったときだけ回すのがオススメです。性能は計測していないので、未検証です。

### 7. サーバーが毎フレーム書いたNiagaraのUser値は、ネットワークで段になる

Verseから毎フレーム`Scale`を書くと、大きさの変化がカクつきました（シーケンサーでは滑らかです）。サーバーの値が段になって各クライアントに届くためです。

Verseは「値（閾値以上に変化したときだけ）」と「合図（`Pop`を1にする）」だけを書き、追従やはじけの補間はNiagara側に任せます。毎フレーム動かしたい場合は`branch`で`Sleep(0.0)`ループにします（通常のTickは0.2秒ごとで粗いです）。ただ、通信量がかさむので、書く量は絞りましょう。

### 8. UEFNではNiagaraのカスタムHLSLが使えない: 動的入力・ビルトインノードで組む

カスタムHLSLが使えないので、Multiply / Subtract / Clamp / OneMinus / Lerp_Vector / MakeVectorなどの動的入力で組みます。たとえば`Scale = User.Scale × clamp(User.VisibleCount − 並べた物の番号, 0, 1)`のような形です。

円形プリミティブを避けてノイズで形を作るなら、次の手があります。

- ノイズのしきい値を年齢で上げて削る
- 動くノイズでUVを揺らす
- フレネル × ノイズ、Curl Noise Force、粒子ごとの乱数

オーラ状のエフェクトは、標準のノードとモジュールだけで作れました。

色や個数を外から制御したいのに色が色カーブで決まっている場合は、マテリアルではなくNiagaraに`User.ColorBlend`（0〜1で2色を補間）のようなパラメータを足します。メッシュ系は色の渡し方をDynamic Parameterに替えると、毎フレーム書けば出ているパーティクルも変わります。

外から入れたUser値が効かなかった原因は、置き直す前の仮の部品に入れていたことでした。置き直した直後に入れると効きます。

v43.12の時点では、PythonからNiagara値トラックの「どの値か」を設定できません。そこで、値を置き物の大きさのキー（3Dトランスフォームのトラック）で渡す回避があります。ワールド座標で動かして、大きさが見た目に効かない作りにしないと、平たく伸びます。

屈折マテリアル（Unlit・両面・ピクセル法線のずらし）は、フレネルだけだと球の内側で見えず、ノイズで揺らすと砂のように散ったので、ワールド位置のサイン波にしました。エディタ再生でNiagaraの歪みが見えないときは、球のメッシュ + 屈折マテリアル + 大きさキーの方が確実でした。

### 9. Niagaraの保存と編集の癖

`SetEmitterData`は変更済みの印を付けないので、Pythonで`modify()`してから保存してください（[AnimationAndSequencerPython](AnimationAndSequencerPython.md)）。

MCPの`AddModule`は、`moduleName`に指定したモジュールの後ろに入ります。また、エミッターのPlatformsがモバイルで出さない設定になっていることがあります（[MobileRenderingChecklist](MobileRenderingChecklist.md)）。

### 10. AutoPlayのparticleを付け替えると二重に再生されうる

1回だけ（Loop=Once）のNiagaraが、Verseで再生を呼んでいないのに2回出ました。`particle_system_component`の`AutoPlay`は、シーンに追加されたときと、無効から有効にしたときに再生します（v44.00のdigestの説明）。prefabでAutoPlay=trueのまま、シーンへの追加とキャラ追従のための付け替え（親・原点の変更）で2回再生された、という見立てです。

対処は、prefabの`AutoPlay`を切り、Verseで位置が決まった後に`Play()`を1回呼んであげることです。prefabだけ先に入ると何も出なくなるので、prefabとVerseは同時に入れてください。これで1回になったかは、実機でまだ確認していません。

直らない場合は、Niagaraの中の長さの違うエミッタが2回に見えているだけかも調べてください。

### 11. メッシュパーティクルのマテリアルの色が出ないときは、用途のチェックを入れる

Niagaraのメッシュパーティクルに付けたマテリアルの色が出ない場合があります。そのときは、マテリアルの詳細で「Niagaraメッシュパーティクルで使用」（Used with Niagara Mesh Particles）をオンにしてみてください。これは2025年の公開情報で、まだ確認していません。

### 12. 近づくと反応するNiagaraを、Verseなしで作る

人が近づくと逃げる粒のような演出は、Verseなしで作れます。粒の更新の中で、見ている人のカメラの位置を読めるためです。`ReturnCameraPosition`（位置）、`DistanceToCamera`（距離）、`CameraFade`（距離を0〜1に）は、どれも入力欄に入れるDynamic Inputです。

| やりたいこと | 作り方 |
|---|---|
| 逃げる粒 | Particle Updateに`PointAttractionForce`を足して、`Attractor Position`に`ReturnCameraPosition`を入れ、`Attraction Strength`を負にします（例: −900、半径260 cm、falloffオン）。`Drag`を足すと離れた所で止まります。 |
| 逃げた粒だけ光らせる | `ScaleColorBySpeed`を使います（例: 速さ15〜110 cm/秒で明るさ1.6〜26倍）。距離を別に計算しなくて大丈夫です。 |
| 近くだけ現れる | `ScaleColor`の`Scale Alpha`に`CameraFade`を入れて、`Fade Distance`を負にします（例: Offset 430、Distance −220で、430 cmで0、210 cm以内で1）。 |

力のモジュールは`SolveForcesAndVelocity`より上に置きます。下にあると「事後依存関係が満たされていません」の警告が出ます。MCPの`AddModule`は末尾に足すので、Solveを消して最後に足し直してください。

反応の中心はキャラクターの体ではなくカメラなので、三人称では体より後ろになります。ほかのプレイヤーやNPCには反応せず、見え方は人ごとに違います。全員で同じ反応にしたい場合は、Verseから位置を渡しましょう。

`ShapeLocation`の`Box Midpoint`はcmではなく、箱の大きさに対する割合です。`(0.5, 0.5, 0.5)`で中心になります。

### v43.00での変更

43.00で、AutoPlayがオフのパーティクルを`Enable()`が再生してしまう不具合が修正されました。v43以降で変わった可能性があり、未検証です。

## やりがちな失敗

- 追従させたいときに、キャラクターentityへ`particle_system_component`を直接付けないでください。
- 左右の手に同じExclusivity IndexのVFXを付けると、片方が置き換わります。
- プレビューの値は、NSアセットに残したまま保存しないでください。

## 確認したこと
- 片側だけ確認（v43.00実機）: 2の付ける前の書き換えと、`SpawnParticleSystem`の向き合わせ。
- 未検証: 付けた後の書き換えがクライアントに届くか。
- 未検証: 5の消し方（ビルドまで）。
- 片側だけ確認（v43.10実機）: 6のpropへの親子付けと、7のネットワークで段になること。
- 片側だけ確認（v43.12）: 8の動的入力と、9の保存と編集の癖。
- 未検証: 10の二重再生の原因と対処（v44.00のdigestの説明とアセット調査からの見立て）。
- 未検証: 11のマテリアルの用途チェック（2025年の公開情報）。
- 片側だけ確認（v44.00エディタ）: 12の内容。プレイでは未確認です。

## 関連
- [MaterialParametersFromVerse](MaterialParametersFromVerse.md)
- [MeshSlicingWithMaterialClip](MeshSlicingWithMaterialClip.md)
- [MobileRenderingChecklist](MobileRenderingChecklist.md)
- [AnimationAndSequencerPython](AnimationAndSequencerPython.md)
- [AudioDevices](AudioDevices.md)
