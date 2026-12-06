# キャラクターのアニメ再生（play_animation_controller）

> 要約: Verse からキャラクターにアニメ（ポーズ・ダンス・構え）を再生するときの罠。`?PlayCount := -1.0`（無限）は再生直後から `play_animation_state.Error` になる。`play_animation_instance` には（v44.00 時点では）一時停止・次アニメの予約が無い。`Stop()` だけでは姿勢が残ることがある。スタシス（`PutInStasis`）と同じフレームで再生すると即 Interrupted になる。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（実機・ビルドでの記録。各項目に版を併記）

## 問題 / 背景
- `Play(..., ?PlayCount := -1.0)`（無限）は、再生直後から `play_animation_state.Error` になる。
- `play_animation_instance` には、v44.00 時点では一時停止も次アニメの予約も無い。
- `Stop()` だけでは姿勢が残ることがある。
- スタシス（`PutInStasis`）と同じフレームで再生すると、即 Interrupted になる。

## 解決策

### 1. 無限ループは使わず、大きい有限回数にする
- `PlayCount` は 1000.0〜10000.0 などの有限値にし、不要になったら `Stop()` する。
- 既定値に -1 を置いたコードが、レベル側で上書きされていたので偶然動いていた事例がある。既定値も有限にする。

### 1b. 呼ぶ側で `Controller` を取る
- 以降のサンプルが引数に取る `play_animation_controller` は、`fort_character.GetPlayAnimationController[]`（`<decides>`）で取る。キャラクターが無い（リスポーン中など）ときは失敗するので、`if` の条件にして、取れたときだけ再生する。

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

# 置き場所: 自作のデバイスや component が持つ class
# 呼び出し側: 開始処理や入力ハンドラから StartFor(Player, Anim) を呼ぶ。取れた Controller を節2 以降の PlayFor に渡す形に分けてもよい
animation_starter := class:
    var Playing:[player]play_animation_instance = map{}

    StartFor(Player:player, Anim:animation_sequence):void =
        if (Fort := Player.GetFortCharacter[], Controller := Fort.GetPlayAnimationController[]):
            if (Old := Playing[Player]):
                Old.Stop()
            Instance := Controller.Play(Anim, ?PlayCount := 1000.0)
            if (set Playing[Player] = Instance) {}
```

### 2. 再生前に旧 instance を Stop し、instance はプレイヤー別 map で管理する
- 新しく再生する前に既存の instance を Stop しないと、上書き後に古い instance を止める手段が無くなる。

```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

# モジュール直下に var は置けないので、class に持たせる。
# 呼び出し側: 開始処理や入力ハンドラから PlayFor(Player, Controller, Anim) を呼ぶ
animation_player := class:
    var Playing:[player]play_animation_instance = map{}

    PlayFor(Player:player, Controller:play_animation_controller, Anim:animation_sequence):void =
        if (Old := Playing[Player]):
            Old.Stop()
        Instance := Controller.Play(Anim, ?PlayCount := 1000.0)
        if (set Playing[Player] = Instance) {}
```
（型チェック済み・v44.00）

### 3. Stop で姿勢が残るなら「高速 1 回再生」で流す
- 同じアニメを `?PlayRate := 60.0`、`?BlendInTime := 0.0` で 1 回再生して自然に終わらせると、通常のポーズに戻る。

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

# 置き場所: 自作のデバイスや component が持つ class
# 呼び出し側: Stop() しても姿勢が残るときに FlushPose(Controller, Anim) を呼ぶ
pose_flusher := class:
    # 同じアニメをブレンドなしで高速に 1 回再生し、自然に終わらせて通常の姿勢に戻す
    FlushPose(Controller:play_animation_controller, Anim:animation_sequence):void =
        Controller.Play(Anim, ?PlayRate := 60.0, ?BlendInTime := 0.0)
```

### 4. 状態判定
- 再生直後の `GetState()` は Interrupted を返すことがある。Error かどうかの判定にだけ使う。

### 5. 一時停止は「超低速ループ」
- 一時停止の API は無い（v44.00 時点）。姿勢を保つには、`PlayRate = 0.001` でループさせる。

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

# 置き場所: 自作のデバイスや component が持つ class
# 呼び出し側: 姿勢を保ちたいときに HoldPose(Controller, Anim) を呼ぶ。解除は返ってきた instance の Stop()
pose_holder := class:
    # 一時停止の API は無いので、超低速の有限ループで姿勢を保つ
    HoldPose(Controller:play_animation_controller, Anim:animation_sequence):play_animation_instance =
        Controller.Play(Anim, ?PlayRate := 0.001, ?PlayCount := 1000.0)
```

### 6. 継ぎ目のちらつきは、1 本に連結して先に重ねる
- 終了を検知してから次を再生すると、素の姿勢が一瞬見える。2 本を 1 本に連結し、経過時間から「終わる少し前」にループ側をブレンドなしで重ねる。

### 7. 上半身レイヤーの注意
- 上半身レイヤーのアニメは、止まって振り向くと下半身とずれる。静止中は全身レイヤーにする。

### 8. スタシスとの順序
- `PutInStasis` と同じフレームに再生すると Interrupted になる。ポーズ開始の遅延分だけ待ってから再生する。
- 逆に、演出の完了側は「1 フレーム待ってからスタシス」にして、他の component の片付けと順序を取る。

### 9. 広場で全員の踊りをそろえる（未検証: 設計段階）
- `play_animation_controller.Play(Anim, StartPositionSeconds := Start)` の開始位置を、別のシーケンスの再生時刻から借りていると、シーケンスをやめた途端に基準が消える。
- 区間の開始時に `GetSimulationElapsedTime()` を記録し、開始位置 =（今 − 記録）を「1 周の長さ」で割った余り、にする。1 周の長さは区間ごとに持つ（アニメの長さと 1 周がずれると少しずつずれる）。固定のアンカー秒は、区間が違う配置では合わない。
- 全体の再同期（本編の頭出し）が起きたら、踊っている人を合わせ直す。時計（区間の開始時刻）は管理側、踊らせるのは機能側に分ける。

### 10. Play の直後に Error ならブレンドなしで出し直し、失敗理由をログに出す（片側だけ確認（v43.10 実機のログ））
- ブレンド指定付きの `Play` は Error になることがある（`PlayCount = -1` も Error）。`Play` の直後に結果を見て、エラーならブレンドなしで再試行し、状態をログに出す。失敗理由がログに出ない作りにしない。
- 単体再生用に作った自作の再生部品は、`PlayCount` の既定 -1 が実機で Error になった。`PlayCount` には正の値（1000 など）を渡す。
- 上半身レイヤーは「キャラが動いているときだけ上半身」で、座って運ばれているときは効かないと考えられる。腕を走りアニメに焼き込む（未検証）。
（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

# 置き場所: 自作のデバイスや component が持つ class
# 呼び出し側: 開始処理や入力ハンドラから PlayFor(Player, Controller, Anim) を呼ぶ
checked_animation_player := class:
    var Playing:[player]play_animation_instance = map{}

    PlayFor(Player:player, Controller:play_animation_controller, Anim:animation_sequence):void =
        if (Old := Playing[Player]):
            Old.Stop()
        Instance := PlayChecked(Controller, Anim)
        if (set Playing[Player] = Instance) {}

    # Play の直後に結果を見る。Error ならブレンドなしで出し直し、ログに出す
    PlayChecked(Controller:play_animation_controller, Anim:animation_sequence):play_animation_instance =
        First := Controller.Play(Anim, ?PlayCount := 1000.0, ?BlendInTime := 0.2)
        if (First.GetState() = play_animation_state.Error):
            Print("ブレンド付きの Play が Error。ブレンドなしで再試行する")
            Second := Controller.Play(Anim, ?PlayCount := 1000.0, ?BlendInTime := 0.0)
            if (Second.GetState() = play_animation_state.Error):
                Print("ブレンドなしの再試行も Error")
            return Second
        First
```

- 本編に同期して踊りを始める式（本編の再生秒を基準にする方式）は [SequencerSessionBehavior](SequencerSessionBehavior.md)。

## アンチパターン
- `?PlayCount := -1.0`。
- instance を保持せずに再生を重ねる。
- 再生直後の Interrupted を失敗と判定してリトライする。

## 関連
- [SequencerSessionBehavior](SequencerSessionBehavior.md)
- [CinematicSequenceDevice](CinematicSequenceDevice.md)
- [AnimationAndSequencerPython](AnimationAndSequencerPython.md)
