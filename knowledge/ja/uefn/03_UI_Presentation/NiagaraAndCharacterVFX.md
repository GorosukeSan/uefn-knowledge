# Niagara とキャラクター追従 VFX（User パラメータ・リボン・追従）

> 要約: Verse から Niagara のパラメータを動かす、キャラクターに追従するエフェクトを付ける、ビーム（リボン）を作るときの決まりと罠。Niagara は `particle_system_component` のサブクラス（`NS_X`）で、User Parameter は var として書ける。付ける前に書くと反映される。キャラクター entity に直接付けると他人から見てカクつくので、追従は `visual_effect_powerup_device` を使う。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（実機・ビルドでの記録。各項目に版を併記）

## 問題 / 背景
- Verse で `particle_system_component` をキャラクター entity に付けると、他人から見てカクつく既知の不具合がある（FORT-1140319）。
- 実行時の User Parameter は、entity に付ける前に書けばクライアントに届いた。付けた後の書き換えが届くかは未確認。
- エディタのプレビューで変えた値が、NS アセットの初期値に残る。

## 解決策

### 1. User Parameter は生成クラスの var として直接書く
- Niagara は Verse では `niagara_component` ではなく、アセットごとに生成される `particle_system_component` のサブクラス（`NS_X`）。User Parameter が var として公開される。
- ビームの始点・終点（`BeamStart` / `BeamEnd`）、幅、色、段階などを書ける。「値が変化したフレームで 1 回発火」する int パラメータ（入場カウントなど）も使える。
- プレビュー用に、意味のある既定値を入れておく。

```verse
# 断片（NS_Beam はアセットリフレクションで生成される型）
UpdateBeam(Beam:NS_Beam, From:vector3, To:vector3):void =
    set Beam.BeamStart = From
    set Beam.BeamEnd = To
```

### 2. 書き換えの注意
- **生成クラスを作り、User パラメータを書いてから `AddComponents` すると反映される**（`color` と `int` の User パラメータで、色と発生数が変わった。片側だけ確認（v43.00 実機））。毎回 entity を作って付け、数秒後に `RemoveFromParent` で片付ける。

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
- 未検証: 付けた後（シミュレーション中）の書き換えがクライアントに複製されるか。
- 色や数を変えないなら、`SpawnParticleSystem(アセット, 位置, ?Rotation := ...)` で足りる（向きも `?Rotation` で合わせられた。片側だけ確認（v43.00 実機））。
- プレビューで変えた値は、保存前に初期値に戻す（誰もいないのに演出が走る不具合の原因になった）。Verse が 1, 2, 3… と書く想定のパラメータは、初期値 0。
- 近づくと消える場合は、Bounds を Fixed → Dynamic にする。
- 親のスケールが二重に掛かるので、スケールを持つ Volume などの子にしない。
- 「近づくと明るくなる」などの距離依存は、マテリアル側（カメラ位置）で完結させ、Verse は関与しない。

### 3. キャラクター追従は Visual Effect Powerup デバイス
- 走っても追従し、全員に見えるのは `visual_effect_powerup_device`（自作 Niagara をソケットに付ける）。
- 同じ custom Effect Exclusivity Index だと、後から付けた方に置き換わる。左手 / 右手など同時に付けるものは、番号を分ける。
- 1 つの VFX パワーアップは、1 か所でしか使えない。
- 装備中だけの演出は、アイテムの `fort_item_ability_component` が持つアビリティをキャラクター entity に使って出し、装備解除で Cancel（失敗したら `RemoveFromParent`）する方式もある。

### 4. リボン（ビーム）の作り方
- Facing が Screen だと面が裏返る → Custom にして固定ベクトルを与える。
- パーティクルごとの乱数を使うと 1 本の中でねじれる → 乱数の代わりに発生時刻を使う。
- Spawn の末尾に Set Parameters を置く。
- System 変数が未設定のまま Shape Origin にリンクされていると、原点に出る（エディタのプレビューでは正常に見える）。

### 5. 1 つの Niagara で複数の物を並べるときの消し方（未検証: ビルドまで。見えるのは本人だけで、MCP では未確認）
- 1 つの particle で同じ形を何本も並べる作りで、消すときに entity を親から外すだけ、止めるときに `Stop()` だけだと、出ている 1 本がその場に残った（同時に複数出ているとき）。
- 消すときは `Stop()` → `Disable()` → 見せる相手を空にする（`SetPresentableToPlayers`）→ 親から外す。止めるときも `Stop()` の後に `Disable()`。もう一度出すときは `Enable()` → `Play()`。

### 6. 物理で動く prop に付いてくる Niagara は、prop に親子付けした prop の BP に入れる（片側だけ確認（v43.10 実機））
- Niagara を entity に付け、サーバーで毎フレーム位置を合わせると、クライアントへの反映が遅れ、物理でなめらかに動く `creative_prop` から 2〜3 m 遅れて出た。`creative_prop` に entity を親子付けする API は無い（v43.10 時点）。
- Niagara コンポーネントを持つ prop の BP を作り、レベルで動く prop に親子付けしておくと、つながって出た。出どころは体の中心 (0,0,0) でもよい。
- 多数の entity を毎フレーム動かす演出（多数の筋など）は、Niagara 1 つにまとめ、向きが大きく変わったときだけ回す（未検証: 性能は計測していない）。

### 7. サーバーが毎フレーム書いた Niagara の User 値は、ネットワークで段になる（片側だけ確認（v43.10 実機））
- Verse から毎フレーム `Scale` を書いたエフェクトの大きさ変化がカクついた（シーケンサーでは滑らか）。サーバー値が段になって各クライアントへ届くため。
- 直し方: Verse は「値（閾値以上に変化したときだけ）」と「合図（`Pop` を 1 にする）」だけを書き、追従・はじけの補間は Niagara 側に任せる。毎フレーム動かしたい場合は、`branch` で `Sleep(0.0)` ループ（通常の Tick は 0.2 秒ごとで粗い）だが、通信量がかさむので書く量を絞る。

### 8. UEFN では Niagara のカスタム HLSL が使えない: 動的入力・ビルトインノードで組む（片側だけ確認（v43.12））
- 動的入力（Multiply / Subtract / Clamp / OneMinus / Lerp_Vector / MakeVector など）で組む。例: `Scale = User.Scale × clamp(User.VisibleCount − 並べた物の番号, 0, 1)`。
- 形をノイズで作る（円形プリミティブを避ける）: ノイズのしきい値を年齢で上げて削る、動くノイズで UV を揺らす、フレネル × ノイズ、Curl Noise Force、粒子ごとの乱数。オーラ状のエフェクトを、標準ノード・モジュールだけで構成できた。
- 色や個数を外から制御する: 色が色カーブで決まっているなら、マテリアルではなく Niagara に `User.ColorBlend`（0〜1 で 2 色を補間）のようなパラメータを足す。メッシュ系は、色の渡し方を Dynamic Parameter に替えると、毎フレーム書けば出ているパーティクルも変わる。
- 外から User 値が効かないのは、前の仮置き部品へ外から入れたため。**置き直した直後に入れると効く**。
- v43.12 時点では、Python から Niagara 値トラックの「どの値か」を設定できないので、値を「置き物の大きさのキー」（3D トランスフォームのトラック）で渡す回避がある（ただしワールド座標で動かして、大きさが見た目に効かない作りにしないと平たく伸びる）。
- 屈折マテリアル（Unlit・両面・ピクセル法線のずらし）は、フレネルのみだと球の内側で見えず、ノイズで揺らすと砂のように散った。ワールド位置のサイン波にした。エディタ再生で Niagara の歪みが見えないときは、球のメッシュ + 屈折マテリアル + 大きさキーの方が確実だった。

### 9. Niagara の保存と編集の癖（片側だけ確認（v43.12））
- `SetEmitterData` は変更済み印を付けない。Python で `modify()` してから保存する（[AnimationAndSequencerPython](AnimationAndSequencerPython.md)）。
- MCP の `AddModule` は、`moduleName` に指定したモジュールの「後ろ」に入る。
- エミッターの Platforms がモバイルで出さない設定になっていることがある（[MobileRenderingChecklist](MobileRenderingChecklist.md)）。

### 10. AutoPlay の particle を付け替えると二重に再生されうる（未検証: v44.00 の digest の説明とアセット調査からの見立て。1 回になったかは実機未確認）
- `particle_system_component` の `AutoPlay` は、「シーンに追加されたとき、または無効から有効にしたとき」に再生する（digest（v44.00）の説明）。1 回だけ（Loop=Once）の Niagara が、Verse に再生の呼び出しが無いのに 2 回出た。prefab で AutoPlay=true のまま、シーンへの追加と、キャラクター追従のための付け替え（親・原点の変更）の 2 回で再生されたと見立てた。
- 対処: prefab の `AutoPlay` を切り、Verse で位置が決まった後に `Play()` を 1 回呼ぶ。prefab と Verse の変更は同時に入れる（prefab だけ先に入ると何も出なくなる）。
- 直らなければ、Niagara の中の複数の輪（長さの違うエミッタ）が 2 回に見えているだけの可能性も調べる。

### v43.00 での変更
- 43.00 で、`Enable()` が AutoPlay オフのパーティクルを再生してしまう不具合が修正された（未検証（v43 以降で変わった可能性））。

## アンチパターン
- キャラクター entity に `particle_system_component` を直接付けて追従させる。
- 左右の手に同じ Exclusivity Index の VFX を付ける。
- プレビュー値を NS アセットに残したまま保存する。

## 関連
- [MaterialParametersFromVerse](MaterialParametersFromVerse.md)
- [MeshSlicingWithMaterialClip](MeshSlicingWithMaterialClip.md)
- [MobileRenderingChecklist](MobileRenderingChecklist.md)
- [AnimationAndSequencerPython](AnimationAndSequencerPython.md)
- [AudioDevices](AudioDevices.md)
