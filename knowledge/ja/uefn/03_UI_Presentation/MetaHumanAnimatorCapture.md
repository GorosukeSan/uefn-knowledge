# 撮影した映像から顔と体のアニメーションを作る（MetaHuman Animator）

> 要約: 自分で撮った映像からキャラの顔や体を動かしたいけれど、工程が多くて迷うときの流れです。アシスタントに頼む方法と、手で行う手順をまとめています。
> 対象: UEFN v44.10

## アシスタントに任せられる

UEFNでは、アシスタント（またはMCP経由の外部エージェント）に頼むと、映像の取り込み、キャリブレーション、深度、Identity、ソルブ（映像から動きを計算する処理）、書き出しを順に動かせます（v44.10の公式ドキュメント）。手で通すと工程が多く、どれが必要かは映像の種類（ステレオ・1台・音声だけ）で変わります。

1台のカメラで体まで取るMarkerless Motion Captureは、v44.10のUEFNでは実験的で、使った島は公開できません。

## 作り方

### 1. 映像の種類で必要な工程が変わる

| 映像の種類 | 必要な工程 |
|---|---|
| 1台のカメラ（モノ）または音声 | 取り込み、ソルブ、書き出しです。キャリブレーションと深度は要りません。 |
| ステレオ（2台） | 取り込み、キャリブレーション、深度、Identity、ソルブ、書き出しです。いちばん正確です。 |

ステレオのキャリブレーションにはチェッカーボードの撮影が要るので、ボードの寸法も伝えます。音声だけでも顔の動きはソルブできます。体は顔と同じ映像からソルブして、同じキャラクターに一緒に書き出せます。

使える入力は、モノの映像、ステレオの映像、テイクのアーカイブ（.zip）、Live Link Faceの記録です。アシスタントは映像の欠点までは直せないので、顔を明るく撮り、ピントを合わせ、全体を入れて、手などで隠さないようにしましょう。

### 2. 頼み方は2つ

1つは、UEFNのアシスタントのパネルに頼む方法です。先に計画を出させてから、実行を指示するのがオススメです。

もう1つは、UEFN MCP経由で外部のエージェントに頼む方法です。Editor PreferencesのAgentic Workflows > Model Context Protocolでサーバーを起動して、使うエージェントの設定を生成します。MetaHumanとCapture Managerのツールセットが見えるか確かめてください。

深度やソルブのような長い処理は裏で動きます。動かし直さずに、状況を聞きましょう。パスは正確に渡してください。

### 3. できること・できないこと（v44.10時点）

アシスタントにできるのは、次のことです。

- テイクの検索と点検（フレームレート・タイムコード・ステレオの整合。ファイルは変えない）
- 取り込み（映像は画像の連番になり、Footage Capture Dataになる）
- キャリブレーション（再投影誤差を返す）
- 深度、Identityの各段階、ソルブ
- 書き出し（リターゲッターを指定して、顔と体を体のメッシュへ一緒に）

逆に、次のことは自分で操作します。

- メッシュからIdentityを作る（映像から作るか、Identityエディタでメッシュから作る）
- AutoRiggingへのサインイン（ステレオ・深度を使うIdentityを作る前に済ませる）
- Level Sequenceへの書き出し（アシスタントはAnimation Sequenceに書き出すので、MetaHuman Performanceエディタで行う）

アシスタントはAnimation Sequenceまでで止まります。音と一緒に再生したい場合は、Level SequenceにキャラクターのBodyトラックと、テイクのSound Waveの音トラックを足します。島で再生するなら、そのLevel Sequenceを[Cinematic Sequenceデバイス](CinematicSequenceDevice.md)につなぎます。

ソルブは数分かかります。体のソルブは5段階で、最初がいちばん長いです。エディタの通知に段階とCancelのリンクが出ます。

### 4. 1台のカメラで体も取る（実験的）

マーカーもスーツもスタジオも使わず、スマホやWebカメラの映像から、手を含めた体のアニメーションを作れます。演者の大きさに合わせたFortniteのスケルトンに付き、MetaHumanとFortniteマネキンへのリターゲットが用意されています。

処理は自分のPCの中で行い、UEFNでは使うときにモデルがダウンロードされます。必要なのは、UEFN 44.10以降（UEなら5.9以降とプラグイン）、Live Link HubとCapture Managerのプラグイン、1人の演者を1台のカメラで撮った映像です。実験的な機能を使った島は公開できないので、注意してください。

顔と体を別のカメラで撮った場合は、Level Sequenceでソルブを合わせます。キャラクターがまだ無いときは、代わりのMetaHumanで先にソルブしておけば大丈夫です。MetaHumanは同じアニメーションのカーブを共有しています。

### 5. 手で行うときのモノ映像の手順

まず取り込みです。

1. Tools > Live Link Hubを開き、左上でCapture Managerを選ぶ
2. Data DevicesのAddからMono Video Ingestを足して、表示名と映像のあるフォルダを設定する
3. ファイルをAdd to Queueしてから、Startする

Content BrowserのAll > Content > CaptureManager > Importsに、capture dataアセットができます。

デフォルトの変換はWindows Media Frameworkです。FFmpegにすると対応形式が広がり、fpsが不正になる危険も減ります。Live Link HubのSettings > Plugins > Capture ManagerでUse Third Party Encoderをオンにして、ffmpeg.exeのパスを入れます。

次にソルブです。Content BrowserでMetaHuman > MetaHuman Performanceを作り、Footage Capture Dataに取り込んだ映像を入れます。デフォルトでは顔だけなので、必要に応じて変えます。

| やりたいこと | 設定 |
|---|---|
| 体だけ | Facial Trackingをオフ、Body Trackingをオン、Head Movement ModeをDisableにします。 |
| 顔と体 | 両方オンにして、Facial Tracking > Advanced > ModelsでFace DetectorをSmall Face Detector、Face SolverをSmall Face Solverにします。 |

顔が画面の中で小さく写るときも、Small Faceの方を使います。顔のリグが無いキャラクター（UEFNのカスタムアウトフィットなど）は、体だけが動きます。

最後に書き出しです。タイムラインで範囲を切り、Process、確認、Export Animationの順に進めます。書き出し先のスケルトンは2つあります。Existing SkeletonはMetaHumanのスケルトンへ自動でリターゲットします。Performer Skeletonは演者の比率の新しいスケルトンを作るので、MetaHuman以外へリターゲットするときに使います。

MetaHumanを用意できるのはUE側だけです。MetaHuman CharacterアセットのAssemblyでUEFN Exportを選び、UEFNを閉じてから組み立てます。UEFNにはWindow > MetaHuman Importerで取り込みます。

当てるときは、Level SequenceにMetaHumanのブループリントを置き、Add Actor Trackでトラックを足します。BodyとFaceにあるControlRigのトラックを消して、BodyにAnimation Sequenceを足してあげます（顔もソルブしたならFaceにも）。

プレイヤーのキャラクターに当てられるのは、シネマティックの中だけです。NPCには、スケルタルメッシュのNPCキャラクター定義で当てます。FortniteのキャラクターにMetaHuman Animatorのシーケンスを当てるとスケルトン全体がリセットされるので、別のキャラクターに使う場合はリターゲットしてください。NPCのカスタムアウトフィットは実験的で、公開できません。

## やりがちな失敗

- 公開する島で、実験的な体のキャプチャを使ってしまう。
- 長い処理の途中で、同じ依頼をやり直す。

## 関連
- [キャラクターのアニメ再生](CharacterAnimationPlayback.md)
- [Cinematic Sequenceデバイス](CinematicSequenceDevice.md)
- [Pythonでのアニメ生成・リターゲットとLevel Sequenceのキー編集](AnimationAndSequencerPython.md)
- [自作の見た目をプレイヤーに着せる](CustomOutfitCosmetics.md)
- 公式: [MetaHuman Animator with the assistant](https://dev.epicgames.com/documentation/fortnite/metahuman-animator-with-the-assistant-in-unreal-editor-for-fortnite)、[mono video capture](https://dev.epicgames.com/documentation/fortnite/character-animation-from-mono-video-capture-in-unreal-engine-and-unreal-editor-for-fortnite)
