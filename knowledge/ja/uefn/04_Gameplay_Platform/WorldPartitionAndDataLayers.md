# World Partition・データレイヤー・空間ロード（チェックイン検証と「見えない・残る」問題）

> 要約: entityを変えただけでチェックインの検証が大量に落ちる、演出で出し入れする物がクライアントで見えない・残る、というときに読むページです。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認

## はじめに

entityを1つ変えると、レベルのパッケージ（umap）もチェンジリストに入ります。そしてチェックイン時の検証（World Partitionのチェンジリスト検証）がレベル全体を見るので、自分の変更と無関係な指摘が一度に出ます。

また、「空間ロード」ありのactorは、その人が近くにいない間は端末に読み込まれません。データレイヤーも、読み込む順序と外す役を間違えると困ったことになります。順番に見ていきましょう。

### 1. チェックイン検証の3類型

entityを変えただけで、100件を超える指摘が出た例の内訳です。自分でデータレイヤーに入れたことが原因になります。

| 類型 | 件数の目安 | 原因 | 直し方 |
|---|---|---|---|
| レベルがデータレイヤー内の物を参照 | 最も多い | 小道具を操作するデバイスなどが、データレイヤーに入ったactorを参照している | 参照する側と先を同じレイヤーにそろえる、または参照先をレイヤーから出す |
| 空間ロードONの物をVerseから参照 | 次に多い | Verseが`@editable`で参照するactorの`Is Spatially Loaded`がON | **Verseから参照する物は`Is Spatially Loaded`をオフにする** |
| 画質切り替えの仕掛けと参照先が別レイヤー | 少数 | 画質で出し分ける管理actorと、参照先のライトが別のデータレイヤー | 同じレイヤーにそろえる |

umapを別のユーザーがチェックアウトしていると、チェックインに入れられません。チェックイン対象からumapを外すと、残りの指摘は出ないと考えられますが、まだ確認していません。

MapCheckの「空間ロードされたactorを参照」の警告は、公開を止めません（→ [SessionValidationErrors](SessionValidationErrors.md)の1）。チェックイン時の検証の指摘はこれとは別物で、こちらはチェックインを止めます。

小道具と付属物のように、親子で空間ロードの設定が食い違っても検証エラーになります。親子はそろえてあげましょう。

### 2. 演出で出し入れするactorは常に読み込む

2回目の再生で前回の物が残ったり、区画へ移った直後の1〜2フレームだけ既定表示の物が映ったりします。特定の人にだけ演出が出ない、区間の終わりの「元に戻す」が届かず物が残る、という症状もあります。

見立てとしては、こうです。空間ロードありのactorは、その人がそばにいない間は読み込まれず、その間にシーケンスの表示キーが過ぎてしまいます。後で読み込まれると、表示や非表示がレベルの既定のままの状態で現れます。

対策は組み合わせて使います。

1. 演出で出し入れする物は、常に読み込みます（`is_spatially_loaded=False`）。
2. レベルの既定を「ゲームで非表示」にしておきます。
3. 次の区間の最初の1フレームを「前の区間の最後の値」にする、前処理用と後処理用のシーケンスを別に作ります。

ただし、これは効かなかった例もあります。空間ロードをオフにしても、2回目に残る症状が直らなかったことがあります。出し入れをVerseのcomponentに移すと直りますが、毎フレーム書く位置はクライアントに段で届いてカクつきます（→ [03_UI_Presentation](../03_UI_Presentation/_Index.md)の演出関連のページ）。「オフにしたから直った」と決めつけないようにしましょう。

### 3. データレイヤーは「先にロード」、外すのは最後の人が

「開始地点へ移してからロード」にすると、床の当たり判定がまだ無いので、約25mも落下しました。先にロードを始めて、約3秒待ってから移してあげましょう。

外すタイミングにも注意が必要です。1人の退出で全員の画面から外れてしまう不具合は、読み込みは人ごとにして、外すのは最後の人が抜けるとき（機能の終了）にまとめることで直りました。結果画面を見終えるまでは外さず、切断時は割り当てだけ空けます。

読み込みを人ごとに行うには、データレイヤートラックを持つシーケンスを、人ごとの発信者のみのデバイスで再生します。終了時の状態はForceKeepStateです。デバイスは人ごとに割り当てて、長さが過ぎたら空けます。取り違えは、人ごとの通し番号で防ぎます。

ロード画面の長さは、`Max(基本のロード画面秒, 移動の遅延 + Max(読み込みシーケンスの長さ, 最小ロード秒))`で決めます。シーケンスの長さは`cinematic_sequence_device.GetSequenceLength()`で取れます。

初期状態がUnloadedのデータレイヤーに入れたアセットは、読み込む仕組みが無いと、ゲーム中は出ません。キャラクターデバイスは、データレイヤーに入れられません。

詳しい順序と途中退出の扱いは、[03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md)の6・9を参照してください。Verseの修正とレベルのデータレイヤー設定は組で扱い、片方だけ巻き戻さないようにします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 読み込みを先に始めて、少し待ってから移し、ロード画面の長さを空ける
area_travel_device := class(creative_device):
    @editable
    TravelButton:button_device = button_device{}

    # データレイヤートラックを持つシーケンス
    @editable
    LoadSequence:cinematic_sequence_device = cinematic_sequence_device{}

    @editable
    Teleporter:teleporter_device = teleporter_device{}

    BaseLoadingSeconds:float = 5.0
    MoveDelaySeconds:float = 3.0
    MinimumLoadSeconds:float = 2.0

    # シーケンス装置は 1 人ぶん。使っている間は次の人を受け付けない
    var Busy:logic = false

    OnBegin<override>()<suspends>:void =
        TravelSubscription := TravelButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            TravelSubscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if (not Busy?):
            set Busy = true
            spawn{ Travel(Agent) }

    Travel(Agent:agent)<suspends>:void =
        defer:
            set Busy = false
        LoadSequence.Play(Agent)
        Sleep(MoveDelaySeconds)
        # 待つ間に抜けた人は移さない
        if (Player := player[Agent], Player.IsActive[]):
            Teleporter.Teleport(Agent)
            Sleep(LoadingSeconds() - MoveDelaySeconds)

    LoadingSeconds()<transacts>:float =
        LoadSeconds := Max(LoadSequence.GetSequenceLength(), MinimumLoadSeconds)
        Max(BaseLoadingSeconds, MoveDelaySeconds + LoadSeconds)
```

読み込みのシーケンスを本人向けに再生し、3秒待ってから移す例です。残りの時間は、上の式からロード画面の長さを出して待ち、その間は次の人を受け付けません。続けて押されると、同じシーケンス装置を2人で取り合ってしまうからです。ロード画面の表示と、装置を人ごとに割り当てる管理は含めていません。

### 4. データレイヤートラックの既知の問題

フォーラムには「2回目以降のオンで数フレーム見えて消える」（FORT-1167009、未修正）と、「データレイヤーはサーバー単位で全員に効く」という報告があります。曲の鳴り直し、打ち上げ後の操作、発信者のみのシーケンスが2ラウンド目以降に流れない件も未修正で、確かな回避策の報告はありません。

参加者にだけ流す設計の場合、その人の画面だけで切り替わるのか全員分なのかは、まだ確かめ切れていません。人数を変えて、実機で確かめてください。

### 5. 遠い場所への転送: 行き先の読み込みと先読みの方法

遠く離れた区画へ移すと、行き先に空間ロードONのactorが数百個ある場合、到着してからクライアントで読み込みが走ります。entityの`SetGlobalTransform`で移しても同じです。転送後に曲が小さく聞こえる現象の候補にも挙げましたが、因果は確かめていません。

音については、先に設定を見てみましょう。シーケンスの音がマスタートラック・2D・減衰の上書きなし・SoundWaveの減衰なしなら、位置で音量は変わりません。そのうえでミックスを疑います。サウンドクラス未設定の曲は標準の系統に入り、場面のミックスで下がります（→ [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)の10）。

切り分けは、近い転送でも起きるか、`TeleportTo`で移し直された人だけかを見ます。

先読みには3つの案があります。

1. 行き先の`Is Spatially Loaded`をオフにします。確実ですが、常駐してメモリを使います。
2. 転送の前に、固定カメラを行き先へ向けます。
3. 行き先をRuntime Data Layerにまとめ、シーケンスのData Layerトラックで、転送の数秒前に有効にします。3節と同じやり方でVerseの変更は要らず、時刻は実機で合わせます。

到着点に`teleporter_device`などのVerseから参照するデバイスを置く場合は、1節のとおり常に読み込みます。

## やってしまいがちなこと

データレイヤーに入れた物を、別のレイヤー（または無レイヤー）のデバイスやVerseから参照するのは避けましょう。Verseが参照するactorの`Is Spatially Loaded`は、ONのままにしないでください。

「開始地点へ移してからロード」にすることや、1人の退出のたびにデータレイヤーを外すことも失敗の元です。また、空間ロードをオフにしただけで、演出の「残り」が直ったと断定しないようにします。

## 確認したこと
- 片側だけ確認（v43.10エディタ）: チェックイン検証の3類型。
- 片側だけ確認（v43.10実機、2人）: 落下の対処と、データレイヤーを外す役。
- 片側だけ確認（v43.10の設定値）: シーケンスの音が位置で変わらない条件。
- 未検証: 2節の原因は複数の事例からの見立てで、効かなかった反例もあります（反例は非公開版で確認）。
- 未検証: 4節はフォーラムの報告の紹介で、自分では確かめていません。
- 未検証: 5節の転送と先読みは見立てで、効果は実機で確かめていません。読み込みの基準がカメラの位置かどうかは、v43.12時点で未検証です。
- 見え方の出し分けの検証で確認: キャラクターデバイスをデータレイヤーに入れられないこと。
- `GetSequenceLength()`はv43.00で追加されたものです。

## 関連
- [SessionValidationErrors](SessionValidationErrors.md)
- [SequenceAndAudioDevices](SequenceAndAudioDevices.md)
- [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md)
- [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)
