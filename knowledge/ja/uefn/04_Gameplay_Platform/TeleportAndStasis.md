# プレイヤーのテレポート・向き変更・スタシス

> 要約: `TeleportTo` / `SetGlobalTransform` / `PutInStasis` が効かない・流される・浮くといった問題の対処と、成功の検証方法。プレイヤーを区画間で移す、演出で固定する、向きを変えるときに使う。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- 位置を書き換えるだけでは移動前の速度・空中状態が残り、到着点から流される／空中で固まる。
- `TeleportTo` が成功を返しても高さが変わらないケース、NPC と重なって失敗するケース、ジャンプ・移動中の `SetGlobalTransform` がサーバーでは効いても画面に残るケースがある。
- 体の向き（yaw）だけを変える API も MoveTo も `fort_character` に無い。
- 地面にいるキャラや物理 OFF のキャラには `SetLinearVelocity` が効かない。

## 解決策

### 1. 方法の使い分け
対象と距離で使い分ける。全体の結論は `要確認` のまま（原本でも決着していない）。

| 対象・状況 | 方法 | 印 |
|---|---|---|
| 物理 prop（距離を問わない） | `SetGlobalTransform`。`TeleportTo` は成功を返しても動かないことがある（→ [PhysicsPropControl](PhysicsPropControl.md) の 3） | 片側だけ確認（v43.10 実機） |
| プレイヤーのキャラ・近距離 | `FortCharacter.TeleportTo[Pos, Rot]`（failable）を先にして位置差で検証し、失敗したときだけキャラの entity に `SetGlobalTransform` | 未検証（v43 以降で変わった可能性。v43.00 の 1 セッションの観測 1 件が根拠） |
| プレイヤーのキャラ・遠距離（遠い区画への入場・演出の終わり・区画間・倒れた人の復帰） | entity の `SetGlobalTransform` で位置を先に書き、0.3 秒後に 150 cm 以上離れたままなら `TeleportTo` で移し直す。「`TeleportTo` が先だと黒いフェードが出る」は実機の確認記録が無い | 要確認（上の行と食い違う。実機では見ていない） |
| スタシス中に段階的に落とす・`TeleportTo` で高さが変わらない | キャラの entity に `SetGlobalTransform` を数ステップ書き込む | 片側だけ確認（ページ全体の目安） |
| 観戦中（キャラ無し） | `Agent.Respawn(Pos, Rot)`、v44.00 からは `Agent.Respawn(Transform)`（`/Verse.org/SpatialMath`）も可（→ [EliminationRespawnAndEndCondition](EliminationRespawnAndEndCondition.md)） | v44.00 の多重定義は digest の宣言 |
| 向きだけ変える（体とカメラ） | 今の位置へ `TeleportTo[CurrentPos, NewRot]`（視点も回る。→ 9 の (a)） | 片側だけ確認（修正後にユーザーが確認） |
| 位置だけ移す（視点は変えない） | `TeleportTo` の向きに今の視点（`GetViewRotation()`、v44.00 からは `GetGlobalViewTransform().Rotation` も）を渡す（→ 9 の (a)） | 片側だけ確認（修正後にユーザーが確認） |
- entity 位置とキャラ本体の位置が乖離するケースもあり、ケースにより使い分けが必要（entity 書き換えだけではキャラが移らない場面もあった）。両方式を選べるオプションを持たせ、到着後の位置をログで確認する。
- `TeleportTo` の向き指定は、後続の `SetGlobalTransform` に上書きされる。
- v44.00 で `fort_character.TeleportTo` / `fort_vehicle.TeleportTo` に `/Verse.org/SpatialMath` の `vector3` / `rotation` を取る多重定義が入った（digest（v44.00））。entity の `GetGlobalTransform()`（`/Verse.org/SpatialMath`）の値を、`Temporary/SpatialMath` へ変換せずにそのまま渡せる。`fort_character.GetGlobalViewTransform()` も同じ型で視点の位置と向きを返す。`/UnrealEngine.com/Temporary/SpatialMath` は v44.00 のリリースノートで非推奨とされているので、新しいコードは `/Verse.org/SpatialMath` 版を使う。
- `SetGlobalTransform` の説明（digest（v44.00））: キャラクターの移動など Scene Graph の外が動かしている transform は、`<predicts>` でクライアントから書いても、後でサーバーの値に直される。プレイヤーの位置は `<predicts>` から書かない。

#### entity の transform を渡して移す（型チェック済み・v44.00。実行時は未検証）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/Characters }

# v44.00: entity の transform をそのまま渡す
MoveToMarker<public>(Char:fort_character, Marker:entity)<transacts><decides>:void =
    T := Marker.GetGlobalTransform()
    Char.TeleportTo[T.Translation, T.Rotation]

# 呼び出し側: 失敗した場合の扱いはここで決める
teleport_arrive_component<public> := class<final_super>(component):
    Arrive(Agent:agent, Marker:entity):void =
        if (Char := Agent.GetFortCharacter[], MoveToMarker[Char, Marker]) {}
        else:
            Print("移せなかった")
```
- 未検証（v43 以降で変わった可能性）: **v43.00 のセッションで、キャラの entity への `SetGlobalTransform` だけで移す方式が 4 地点とも失敗し**、入場処理が取り消された例がある（リリースノートに明記なし。1 セッションの観測）。v43 以降は「`TeleportTo[]` を先に → 位置差で検証 → 失敗時だけ entity 書き込み」の順を既定にし、到着位置をログに出す。旧方式だけの箇所は grep（キャラの entity に対する `SetGlobalTransform`）で洗い出す。
- 要確認（v43.10 以降、遠距離の移動）: ある実装では逆の順に統一した。遠い移動（遠い区画への入場・演出の終わり・区画間・倒れた人の復帰）は、**`TeleportTo` が先だと黒いフェードと「再配置中」が出る**ため、entity の `SetGlobalTransform` で位置を先に書き、0.3 秒後に 150 cm 以上離れたままなら `TeleportTo` で移し直す（移らなかったときだけログ）共通関数にした。ただし黒フェードはコードのコメントに書かれた理由で、実機での確認記録は無い。書き換えが効かなかった頻度をログで見る設計の段階で、v43.00 の「entity 書き換えだけでは失敗」の観測とも食い違う。**条件（v43.10 以降か、移動が遠距離か）で使い分けるのが妥当で、どちらが安定かは今後の検証対象**。使う場合は、移した直後の 0.3 秒は「まだ移っていない人」が元の場所にいる点に注意する。大きな移動にはロード画面を 1 秒挟む共通の入口を作り、リスポーン・強制移動の通知で閉じられても出し直せるようにするとよい。

### 2. 到着直後は短時間スタシスで勢いを消す
- 到着直後に `PutInStasis` → 短時間後に `ReleaseFromStasis`（物理 OFF でも有効）。
- 固定したい演出（プレビュー台など）は「スタシス（AllowFalling=false）→ 次フレーム解除 → `IsOnGround[]` を上限付きで待つ → 水平ずれが閾値以上なら着地高さのまま立ち位置へ戻す → 固定」。空中で固定すると浮いたままになる。
- 未検証: 上の着地待ち手順は設計のみで、実機では確かめていない。

### 3. テレポートの成功を位置差で検証し、失敗時は代替地点
- 移動前の位置を記録 → テレポート → 0.2 秒待つ → 移動距離が閾値（例 500cm。0.2 秒で歩き/ダッシュで動ける約 2m より十分大きい値）未満なら失敗とみなし、次の候補地点を試す。到着地点が元から近い場合は判定不能としてログだけ出す。
- 全候補で失敗したら、入場自体を取り消す（「区画 A にいるのに区画 B の状態だけ付く」不整合を防ぐ）。
- 戻り地点がふさがっているときは周囲 8 方向へずらして再試行し、移し終えるまで区画を空けない。
- 着地点に NPC スポナーが重なっていると毎回失敗する。着地点の近くに NPC を置かない。
- リスポーン直後は Character が未有効のことがあるので、0.1 秒 × 最大 10 回リトライ。

#### 候補地点を順に試す（型チェック済み・v44.00。実行時は未検証）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/Characters }

# 戻り値: 移動に成功した候補があれば true
# 型に注意: Targets は /Verse.org/SpatialMath の transform、Char.GetTransform() は /UnrealEngine.com/Temporary/SpatialMath（cm）。
# 単位の違う 2 つの型を混ぜていて、しきい値 500 は後者（cm）に合わせた値
TryTeleport<public>(Char:fort_character, Targets:[]transform)<suspends>:logic =
    for (T : Targets):
        Before := Char.GetTransform().Translation
        if (Char.TeleportTo[T.Translation, T.Rotation]) {}
        Sleep(0.2)
        After := Char.GetTransform().Translation
        Dx := After.X - Before.X
        Dy := After.Y - Before.Y
        Dz := After.Z - Before.Z
        if (Dx * Dx + Dy * Dy + Dz * Dz >= 250000.0):   # 500 cm の 2 乗
            return true
    false

# 呼び出し側: 全候補で失敗したら入場自体を取り消す
EnterStage<public>(Agent:agent, Targets:[]transform)<suspends>:void =
    if (Char := Agent.GetFortCharacter[]):
        Succeeded := TryTeleport(Char, Targets)
        if (Succeeded = false):
            Print("全候補で失敗したので入場を取り消す")
```

### 4. 向きの変更
- 今の位置への `TeleportTo` で体とカメラの yaw が変わる。体はサーバーで即変わるが、カメラは数フレーム遅れて追いつく。
- 遅れて返る `GetViewRotation` を毎フレームの基準にすると補正がぶれてカクつく。開始時の値だけを使い、以後は自前の yaw を補間で進める。
- 空中で行うと落下が止まり滞空するので、着地を待ってから行う。空中で毎フレーム `TeleportTo` すると落下が打ち消されて浮く。

### 5. スタシスの挙動
- スタシス中は足場が消えても落ちない。床が抜ける演出は次の床へ `TeleportTo` で移して表現する。
- スタシスをかけたまま、`PutInStasis` の直後に `TeleportTo` を呼ぶと失敗する（→ 9 の (c)）。スタシス中に向きを変えるなら「解除 → `TeleportTo` → 即再固定」を同一フレームで行う形になる（未検証: v44.00 時点）。
- 同じフレームで再生したアニメは Interrupted になるので、0.1 秒遅らせて再生する。
- 用途で `stasis_args` を使い分ける: 撮影・固定視点の最中は `{AllowTurning:=false, AllowFalling:=false, AllowEmotes:=false}`（`AllowTurning:=false` でカメラも止まる）、見学中は回転とエモートを許可。
- スタシス中でも `input_action` の Move / Jump / Crouch のイベントは Verse に届く（片側だけ確認（v43.10 実機））。キャラクターをスタシスで止めて隠し、入力で prop（乗り物・ドローン）を動かす作りができる（[PhysicsPropControl](PhysicsPropControl.md)）。ただし、入力を受け取る UI（ボタンのある WBP）を出している間は入力イベントが届かなかった（0 件）。`GetViewRotation` はカメラが切り替わっていないと一定の値のままになる。

### 6. 速度で動かす前に浮かせる
- 地面にいるキャラに速度を入れても動かない。先にキャラの entity を `SetGlobalTransform` で数十 cm 持ち上げてから `SetLinearVelocity` する。
- 物理 OFF のキャラには `SetLinearVelocity` は何も起きない。

### 7. Skydive Volume での打ち上げ
- `launchVelocity` はスカラーで、地上から入ったときだけ効く。立ったまま有効化しても、スカイダイブ中に入っても上がらない。スカイダイブを止めてから BigJump 等で 1 回浮かせ、少し遅れて Volume で受ける。
- `pushForce` はローカル +Z（Volume の回転に従う）。`zoneWidth/Depth` の軸対応は 1 台の bounds で実測してから配置を計算する。
- 意図せず起動する原因: Trigger が「踏むと反応」のまま、`EnabledOnPhase` が Gameplay Only のまま。
- 柱全体を覆うとスカイダイブ中に自分で下へ潜れる。待たせたい高さだけ覆う。

### 8. 複数の場所から掛け外しするスタシスは「理由つきの持ち主」にまとめる（片側だけ確認（v43.10 ビルド。実機はプレビュー台のみ））
- スタシスを 9 か所が直接掛け外ししていたため、後から外した側が、別の理由で掛けていた固定まで外す抜けがあった。
- 理由ごとに登録し、「理由が 1 つでも残っていれば固定、0 になったら解除」する持ち主を 1 つ作り、全箇所をそこ経由にする（HUD を隠す理由の管理と同じ型）。入口で付けた理由を覚えておき、出口で必ず外す。

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Characters }

stasis_reason<public> := enum{Preview, FixedView, Cutscene}

stasis_owner<public> := class:
    var Reasons<private>:[agent][]stasis_reason = map{}

    # 入口: 理由を足して、固定を反映する
    Add<public>(Agent:agent, Reason:stasis_reason):void =
        Current := GetReasons(Agent)
        if (set Reasons[Agent] = Current + array{Reason}) {}
        Apply(Agent)

    # 出口: 自分の理由だけ外す。ほかの理由が残っていれば固定は続く
    Remove<public>(Agent:agent, Reason:stasis_reason):void =
        Rest := for (R : GetReasons(Agent), R <> Reason) { R }
        if (set Reasons[Agent] = Rest) {}
        Apply(Agent)

    GetReasons<private>(Agent:agent)<transacts>:[]stasis_reason =
        if (Found := Reasons[Agent]):
            Found
        else:
            array{}

    Apply<private>(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            if (GetReasons(Agent).Length > 0):
                Character.PutInStasis(stasis_args{})
            else:
                Character.ReleaseFromStasis()

# 呼び出し側: 持ち主は component が 1 つだけ持ち（全員ぶんを map で管理）、掛け外しは全箇所ここを通す
preview_stand_component<public> := class<final_super>(component):
    StasisOwner:stasis_owner = stasis_owner{}

    # 誰が呼ぶか: プレビュー台に入った・出たときのハンドラ
    EnterPreview(Agent:agent):void =
        StasisOwner.Add(Agent, stasis_reason.Preview)

    ExitPreview(Agent:agent):void =
        StasisOwner.Remove(Agent, stasis_reason.Preview)
```

### 9. 到着点・順序・視点の追加の落とし穴（v43.00〜v43.12 の実機ログ）
- (a) **`TeleportTo` は向きの yaw と pitch を適用する（digest の説明）ので、視点（カメラ）も回る**（片側だけ確認（修正後にユーザーが確認））。「カメラの方を向かせる」目的で使うと視点も同じ向きになり、三人称カメラが真後ろ（壁ぎわ）へ回って縮んだ。位置だけ移すなら向きに今の視点を渡す。
  - **v44.00 の不具合修正（リリースノート（v44.00））: プレイヤーのキャラクターの entity に `SetGlobalTransform` をかけると、視点も回るようになった**。v43.x では「体の向きだけ変えるなら entity の `SetGlobalTransform`（体だけ回る）」が使えたが、v44.00 ではこの使い分けは成り立たないと考えられる（未検証: 実機では見ていない）。体だけ回して視点を残したいときは、書き込む transform の向きを今の視点に合わせるか、カメラデバイス・Scene Graph カメラで視点を別に固定する。
- (b) **到着点がコリジョン付きの箱の中だと、`TeleportTo` が毎回失敗する**（片側だけ確認（失敗ログと、当たり判定を変えた後の復旧））。スタンドを囲む大きな箱（QueryOnly）の内側が立ち位置になっていた。v43.00 より前の版では `SetGlobalTransform` が当たり判定を無視して置けていたため隠れていた。背景用の箱は `NoCollision` にする。キャラが固定される場所なら、床が無くても立つ。キャラを毎フレーム `TeleportTo` で追従させる乗り物の台も `NoCollision` にしないと、乗っている間に当たり続けて揺れる。
- (c) **`PutInStasis` の直後の `TeleportTo` は失敗する**（片側だけ確認（ログで 1 回目が失敗、順序の入れ替え後に成功））。2 回目は成功しても高さが前のままだった。先に移動してから `PutInStasis` する。着地後に目標の高さとの差が 50 cm 以上なら、立ち位置へ置き直す補正を足した。
- (d) **移動対象の指定**: 「対象区画の Volume の中にいる人だけ移す」設定は、Volume の判定が 0 人だと誰も送られない不具合になった（対象が 0 人だった旨のログが出た）。全員を対象にする設定の方が安全。通路にいる人が演出終了時のテレポート対象から外れる問題には、演出の開始で出る見えない壁を足し、壁が出ている間に通路の人を先に区画内へ移し、終了で壁を消した。見えない板の範囲が狭いと、浮いていた人が足元の床を失って落ち、演出から外れた。
- (e) **「受け付けた」を返すなら必ず移し終える**: 椅子ごとのテレポートを「予定を覚えるだけ」にして成功を返す入口は、同じ合図で別の処理（段階の切り替え）が走って予定が実行前に捨てられると、乗り物だけ移って人が置き去りになる（ログのミリ秒で順序を確定）。呼ぶ側が「そのまま／目的地で着地／目的地で降ろす」を選び、受け付けたら必ず移し終える約束を入口のコメントに書く。直接テレポートしている箇所も入口経由にする。片側だけ確認（v43.10 実機ログ）。
- (f) 未検証: 区画間を `TeleportTo` で移した直後だけ、パワーアップデバイスで付けた見た目（`visual_effect_powerup_device`）が外れて原点に落ちる、という疑い（`SetGlobalTransform` の移動では外れない）。フォーラムに「原点から遠いと外れる」報告がある（`TeleportTo` の報告は無い）。付け直し（0.5 秒待って Clear → Pickup）は、一人称の処理が外した頭装備まで復活する副作用があり、取り消した。
- (g) `TeleportTo` の刻み移動はカクつく。滑らかな移動は [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md) の 3。

## アンチパターン
- 毎 tick `TeleportTo` で持ち上げる（画面がガクガクする）。
- 到着点を、コリジョンのある箱の内側にする。
- `PutInStasis` の直後に `TeleportTo` する。
- テレポートの戻り値だけで成功とみなす。
- 演出用メッシュのコリジョンを QueryOnly にしておく（キャラ移動では壁扱いになり、到着点から弾き出される。`NoCollision` にする）。

## 関連
- [PhysicsPropControl](PhysicsPropControl.md)
- [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md)
- [EliminationRespawnAndEndCondition](EliminationRespawnAndEndCondition.md)
- [NpcSpawnerDevices](NpcSpawnerDevices.md)
