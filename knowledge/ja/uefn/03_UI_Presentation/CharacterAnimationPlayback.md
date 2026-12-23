# キャラクターのアニメ再生（play_animation_controller）

> 要約: アニメを無限再生にしたらすぐErrorになる、Stopしても姿勢が残る、再生がすぐ中断される、という場合の対処です。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（実機・ビルドでの記録。各項目に版を併記）

## つまずきやすい所

Verseからキャラクターにポーズやエモートを再生するときは、いくつか落とし穴があります。

`Play(..., ?PlayCount := -1.0)`で無限再生にすると、再生した直後から`play_animation_state.Error`になります。`play_animation_instance`には、一時停止も次のアニメの予約もありません（v44.00時点）。さらに、`Stop()`だけでは姿勢が残ることがあり、スタシス（`PutInStasis`）と同じフレームで再生すると、すぐInterruptedになります。

## やり方

### 1. 無限ループは使わず、大きい有限回数にする

PlayCountは1000.0〜10000.0くらいの有限値にして、いらなくなったら`Stop()`してください。

既定値に-1を置いたコードが、レベル側で上書きされていたので、たまたま動いていたことがありました。既定値も有限にしておきましょう。

### 1b. 呼ぶ側で`Controller`を取る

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

以降のサンプルが引数に取るplay_animation_controllerは、`fort_character.GetPlayAnimationController[]`で取ります。`<decides>`なので、リスポーン中などでキャラクターがいないときは失敗します。ifの条件に入れて、取れたときだけ再生してあげてください。

### 2. 再生前に旧instanceをStopし、instanceはプレイヤー別mapで管理する

（型チェック済み・v44.00）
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

新しく再生する前に、今のinstanceをStopしています。これをしないと、上書きした後に古いinstanceを止める手段がなくなります。

### 3. Stopで姿勢が残るなら「高速1回再生」で流す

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

同じアニメを`?PlayRate := 60.0`、`?BlendInTime := 0.0`で1回流して、自然に終わらせると、普通のポーズに戻ります。

### 4. 状態判定

再生直後の`GetState()`は、Interruptedを返すことがあります。なので、Errorかどうかの判定にだけ使ってください。

### 5. 一時停止は「超低速ループ」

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

v44.00時点では一時停止のAPIが無いので、`PlayRate = 0.001`でループさせて姿勢を保ちます。解除するときは、返ってきたinstanceをStopします。

### 6. 継ぎ目のちらつきは、1本に連結して先に重ねる

終了を検知してから次を再生すると、素の姿勢が一瞬見えてしまいます。2本を1本に連結して、経過時間を見ながら、終わる少し前にループ側をブレンドなしで重ねてください。

### 7. 上半身レイヤーの注意

上半身レイヤーのアニメは、止まって振り向くと下半身とずれます。じっとしている間は全身レイヤーにしましょう。

### 8. スタシスとの順序

PutInStasisと同じフレームで再生するとInterruptedになるので、ポーズ開始の遅延分だけ待ってから再生してください。逆に演出を終える側は、「1フレーム待ってからスタシス」にすると、ほかのcomponentの片付けと順番が取れます。

### 9. Playの直後にErrorならブレンドなしで出し直し、失敗理由をログに出す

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

ブレンド指定付きのPlayは、Errorになることがあります（`PlayCount = -1`もErrorです）。直後に結果を見て、エラーならブレンドなしでもう一度試し、状態をログに出します。失敗の理由がログに出ない作りにはしないでください。

単体再生用の自作部品で、PlayCountの既定の-1が実機でErrorになったこともあります。PlayCountには、1000などの正の値を渡してください。

上半身レイヤーは「キャラが動いているときだけ上半身」なので、座って運ばれているときは効かないと考えられます。その場合は、腕を走りアニメに焼き込みます（未検証です）。

## やってしまいがちなこと

`?PlayCount := -1.0`を指定すると、再生した直後にErrorになります。instanceを持たずに再生を重ねると、前の再生を止められません。

もう一つ、再生直後のInterruptedを失敗とみなして、やり直さないようにしてください。

## 確認したこと
- 片側だけ確認: ページの多くは、実機とビルドでの記録です。コードはv44.00で型チェック済みです。
- 片側だけ確認（v43.10実機のログ）: 9の内容。
- 未検証: 9の上半身レイヤーと腕の焼き込み。

## 関連
- [SequencerSessionBehavior](SequencerSessionBehavior.md)
- [CinematicSequenceDevice](CinematicSequenceDevice.md)
- [AnimationAndSequencerPython](AnimationAndSequencerPython.md)
