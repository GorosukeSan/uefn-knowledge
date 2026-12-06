# シーケンス・オーディオ・プレイヤー参照デバイスの再生対象

> 要約: Cinematic Sequence Device / Audio Player Device / Player Reference Device を「一部のプレイヤーだけ」「途中参加者込み」で再生するときの落とし穴と回避策。演出、エリア BGM、ダンス同期で使う。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- Visibility = Instigator Only のシーケンスデバイス 1 台に複数人分 `Play(Agent)` すると、一部の人にしか再生されない。
- 対象なしの `Play()` は Everyone 設定のときだけ効く。
- Audio Player の `Register(Player)` は「次の起動の対象に足す」だけで、再生中の `Play()` には反映されない。「起動時に再生し直す」を有効にすると全員の曲が頭に戻る。
- `StoppedEvent` が自分の `Stop()` によるものか外部要因かを区別できない。ループ再生設定だと `StoppedEvent` が来ない。
- Data Layer を切り替えるシーケンスは終了時の状態を保持する（ForceKeepState）ため、Stop だけでは元に戻らない。

## 解決策

### 1. プレイヤーごとに鳴らす音は Instigator Only + Play(Player)
- Audio Player を Instigator Only にし、`Play(Player)` / `Stop(Player)` でプレイヤーごとに鳴らす。曲位置はプレイヤーごとにずれることを許容する。
- 共通 SE は、タグを付けた Audio Player（インスティゲーターのみ）を 1 台置いて全区画で共有し、`Play(Agent)` を参加者分呼ぶ。区画ごとに `@editable` を増やさない。検索は開始を遅らせないよう spawn で行い、見つからなくてもログだけ出して機能は止めない。

### 2. 複数人に流すシーケンスは「プール」か「チーム再生」
- Instigator Only のシーケンスは最大人数分のデバイスを並べてプールし、1 人 1 台割り当てる。
- 集団に流す曲は Instigator's Team 再生にし、参加者を専用チームへ移す（→ [TeamsAsIsolationZones](TeamsAsIsolationZones.md)）。参加者 1 人を起点に `Play(Agent)` し、入退場のたびに「Stop → 参加者 1 人を起点に Play → 演出側シーケンスの `GetPlaybackTime` に `SetPlaybackTime` で同期」。

### 3. 自前の Stop と外部の Stop を時間窓で区別
- 自前停止を 1 関数にまとめ、Stop 時刻（`GetSimulationElapsedTime()`）を記録し、0.5 秒以内に来た `StoppedEvent` は自己起因として無視する。
- 終了検知が必要なシーケンスはループ再生にしない。

#### 自前の停止を無視する場合
外部要因の停止だけ処理したいとき。完全なサンプル（型チェック済み・v44.00）。

```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

sequence_stop_component<public> := class<final_super>(component):
    @editable var Sequence<public>:?cinematic_sequence_device = false

    var LastSelfStop:float = -100.0
    var StoppedSubscription:?cancelable = false

    # 誰が呼ぶか: OnSimulate が StoppedEvent を購読し、cancelable を保持する
    OnSimulate<override>()<suspends>:void =
        if (Device := Sequence?):
            set StoppedSubscription = option{Device.StoppedEvent.Subscribe(OnStopped)}

    OnEndSimulation<override>():void =
        if (Subscription := StoppedSubscription?):
            Subscription.Cancel()
        set StoppedSubscription = false
        (super:)OnEndSimulation()

    # 自前の停止は必ずここを通し、停止時刻を記録する
    StopSelf():void =
        if (Device := Sequence?):
            set LastSelfStop = GetSimulationElapsedTime()
            Device.Stop()

    # 0.5 秒以内に来た StoppedEvent は自分の Stop() によるものとして無視する
    OnStopped():void =
        if (GetSimulationElapsedTime() - LastSelfStop < 0.5):
            return
        HandleExternalStop()

    HandleExternalStop():void =
        Print("Stopped by something else")
```

#### ループ再生でないシーケンスの終わりを待つ場合
再生して終わりを待つだけのとき（自前の停止と区別しなくてよい）。完全なサンプル（型チェック済み・v44.00）。

```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

sequence_wait_component<public> := class<final_super>(component):
    # ループ再生にしないシーケンス（ループだと StoppedEvent が来ない）
    @editable var Sequence<public>:?cinematic_sequence_device = false

    # 誰が呼ぶか: OnSimulate が再生し、終わりまでここで待つ
    OnSimulate<override>()<suspends>:void =
        if (Device := Sequence?):
            # 対象なしの Play() は、シーケンスデバイスの Visibility が Everyone のときだけ効く
            Device.Play()
            Device.StoppedEvent.Await()
            OnSequenceFinished()

    OnSequenceFinished():void =
        Print("Sequence finished")
```

### 4. Data Layer は読み込み用と Unload 用の 2 本のシーケンスで切り替える
- Verse はシーケンスの Play/Stop だけを担当し、Data Layer 状態はシーケンスの Data Layer Track で設定する（責務の二重化を避ける）。
- 消すときは Unloaded にするシーケンスを別に用意して Play する。読み込み用と Unload 用に同じ場所タグを付け、役割タグで区別する（→ [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)）。

### 5. Player Reference Device のマネキンへのバインド
- シーケンスでマネキン（`Creative_Mannequin_C_N`）の名前に直接バインドすると、名前の番号がエディタを開くたびに変わり、サーバーでは順番も違う可能性があるため、1 人しか踊れない/誰も踊れない。
- 正しい形は「参照先 = プレイヤー参照デバイス / 種類 = Creative_Mannequin_C」（UEFN でドラッグして作る形）。Python の `add_possessable` で作ると違う形になる。
- 他で動いている実績があるなら「エンジンのバグで無理」と決めつけず、アセットの中身を比較する。
- `player_reference_device.Register(P)` で見た目を写し、本体を `Hide()` して `MoveTo(pos, rot, 0.1)` で追従させると「分身」演出ができる（しゃがみ中は Z を補正）。

### 6. シーケンスの長さは `GetSequenceLength()` で取る（片側だけ確認（v43.00 実機））
- `cinematic_sequence_device.GetSequenceLength()` はシーケンスの長さを秒で返す。再生前でも再生中でも同じ値（3.5 秒のシーケンスで 3.5）。
- 演出の終わりを待つのに、長さを `@editable` や定数で持たなくてよい。ループ再生で `StoppedEvent` が来ない場合も、`Sleep(Sequence.GetSequenceLength())` で区切れる。
- v43.00 時点で未検証: シーケンス内の VFX が再生されない不具合が直ったか。

### 7. 途中参加者・人ごとの再生は「全員用の本編 1 台 + 音だけ発信者のみの複数台」（未検証: ビルドまで。実機では見ていない）
- すでに終わったシーケンスの終了状態（KeepState）は途中参加者に復元されない。発信者のみのデバイスを 1 人 1 台割り当て、`Play(Player)` の直後に `GoToEndAndStop(Player)` して最終状態を見せる。人数分（最大 16 台）をプールとしてタグで集め、退出・ラウンドの境で返却する。
- 曲を人ごとに鳴らす場合、チーム変更方式（見る人をチームへ移して視認性を「発信者のチーム」にする）は、チームを外れた人の画面にシーケンスの位置が届かず、曲がぷつぷつループする疑いがある。見始めた人に発信者のみの音専用デバイスを 1 台割り当て、`Play(Player)` → `SetPlaybackTime` で本編の秒に合わせ、止めるときは `GoToEndAndStop(Player)` で終えてデバイスを返す形にするとよい。再同期の方式（フレーム指定・時刻指定の流し直しなど）を一定間隔で切り替え、録画で聞き比べて選ぶ。
- シーケンスの完了時の挙動（`KEEP_STATE` / `RESTORE_STATE` / `FORCE_*`）は、トラックの数だけ表にして確かめる。

### 8. チーム再生・離脱の順序の落とし穴（片側だけ確認（v43.12 実機ログ））
- 「発信者のチームだけに流す」デバイスの停止（カメラ・曲）は、対象のプレイヤーを別のチームへ移した後に出すと、対象から外れていて止まらない。離脱の通知を先に送ってから移す（→ [PlayerLeaveCleanup](PlayerLeaveCleanup.md) の 6）。
- 「別のシーケンス装置で流すカメラと本編は、数フレームずれる」は [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md) の範囲。

### 9. 演出の終了後に「観測できないシーケンスの更新を拒否した」が出続ける（未検証: 調査止まり。直していない）
- クライアントログの `LogMovieScene: Refusing to update an unobservable sequence!` が、演出の終了後に毎フレーム大量に出続ける（演出を繰り返すたびに増えた）。直前に「Found 1 duplicate object(s) while resolving binding」が出る。
- 原因ではなかったもの: カメラ停止、曲を止める順序、途中参加の扉のシーケンス、テスト用の足場。残る候補は「全員に流し、終了後も状態を残す設定のシーケンス」と、バインディングを Verse へ移した作業で演出の終了時に止める処理が抜けた可能性。
- 運用: セッション後のクライアントログで多発エラーを grep する。エディタ側のエラー（デバッグ UI、シーズン関連）は切り分けて無視する。

### 10. オーディオまわりの追加（片側だけ確認（v43.00〜v43.12 実機）。ミックスの詳細は [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)）
- **`SetPresentableToPlayers` は見た目（メッシュ・VFX）だけに効き、`sound_component` の音は消えない**。Control Bus で音量を 0 にする案も、複製したミックスでは効かなかった。確実だったのは、Verse から鳴らす音を「演出中は鳴らさない」ことと、Niagara が内部で鳴らす音の再生を切った複製を演出中は置くこと（置き物の prefab の差し替えは設定で持つ）。
- **区画全体のミキサーは、サウンドクラス未設定のシーケンスの曲を消すことがある**。そのミキサーが武器・ガジェット・爆発の系統を 0 にしていて、サウンドクラスが無い曲もどれかに入って消えていた。ゲーム終了の瞬間だけ聞こえたのはミキサーが先に外れたため。その区画内の場所の音を止める入口を「曲 + ミキサー」を止める入口に広げて解決した（修正後の確認は未実施）。
- 自前の実装の例（Epic の API ではない）: ミキサーを再適用する自前の処理が、登録を外した側にも 0.2 秒後に有効化の呼び出しをすると、区画 B への入場時に区画 B 側のあとに区画 A 側が掛け直されうる。ミックスが全体に効くなら後勝ちで、区画 B 側のバス設定が実機で効かない原因の候補（未検証）。
- 区画間の移動の瞬間に曲が約 3.5 dB（約 1.5 倍）、数秒間上がる現象があった。移動時の Verse の音操作もミキサーの付け外しもログに無く、位置の書き換え・スタシス・カメラ戻し・ワールド読み込みが重なる区間だった。スタシスの保持時間を約半分に縮めたところ、カメラの有無で録画を 0.1 秒刻みに比べて ±0.4〜0.6 dB 以内に収まった（耳でも良好）。測り方は、同じ曲の 2 本の録画を波形で 0.1 秒刻みの差分にする。原因（スタシス中の音）は特定していない（未検証）。

## アンチパターン
- Instigator Only のシーケンス 1 台を全員に使い回す。
- 離脱させる人を別チームへ移してから、チーム宛ての停止を出す。
- 再生中の Audio Player に Register して鳴ることを期待する。
- Stop だけで Data Layer が戻ると期待する。

## 関連
- [TeamsAsIsolationZones](TeamsAsIsolationZones.md)
- [PlayerLeaveCleanup](PlayerLeaveCleanup.md)
- [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)
- [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)
- [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md)
