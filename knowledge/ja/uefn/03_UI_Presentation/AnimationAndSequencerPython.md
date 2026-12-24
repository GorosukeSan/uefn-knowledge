# Python でのアニメ生成・リターゲットと Level Sequence のキー編集

> 要約: Pythonでアニメを作ったら再生されない、Sequencerのキーを書き換えたら動きがガタつく…という場合に読む、生成・リターゲット・キー編集の注意点です。
> 対象: UEFN v43.00

## はじめに気をつけること

エディタのPythonを使うと、AnimSequenceを新しく作ったり、リターゲットしたりできます。

プレイヤー参照のマネキンには、`Fortnite_M_Avg_Player_Skeleton`を使ってください。プロジェクトでコピーした骨格で作ったアニメは、そのままでは再生されません。

それと、SequencerのPython APIには、読めない値や足せないチャンネルがあります。先に知っておくと、途中で詰まらずに済みます。

## やり方

### 1. AnimSequenceを新規生成する手順

1. 姿勢を読みます。`AnimPoseExtensions.get_reference_pose` / `get_bone_pose(…, WORLD|LOCAL)`と、`get_anim_pose_at_frame`を使います（無ければ`_at_time`、`AnimDataEvalType.RAW`）。
2. `AssetTools.create_asset(name, folder, AnimSequence, AnimSequenceFactory())`で生成します。
3. `anim.get_editor_property("controller")`を取ります。`open_bracket` → `initialize_model` / `set_frame_rate` / `set_number_of_frames` / `remove_all_bone_tracks` → `add_bone_curve`（無ければ`add_bone_track`）→ `set_bone_track_keys` → `close_bracket` → `save_asset`の順です。

版の違いはhasattrで吸収します。元のアニメは変更せず、同じ名前のアセットがあれば、overwriteフラグが無い限り中止します。

### 2. 骨格違いのリターゲット

骨ごとに、「参照姿勢からのコンポーネント空間の回転差分」を写していきます。ターゲットにしか無い骨は参照姿勢のままにして、pelvisだけ高さの比で移動させます。

骨の名前は、大文字と小文字の違いに注意してください。骨の親子関係はMCPで取得してJSONにしておきます。ちなみに、この方法では、体型の違いで手が重なるのは残ります。

### 3. Sequencer操作の制約

- Gameplay Eventトラックのキー時刻は、v43の時点ではPythonから読めません。記録しておいた値を使います。
- v43.00時点では、回転チャンネルだけのセクションに位置チャンネルを足す命令はありません。Additiveセクションを足して、Z以外のデフォルト値（スケール1など）を消します。
- シーケンサーを開いたままだと、レベルの値がプレビュー値になります。スクリプトは、前提の値をチェックして止まるようにしましょう。
- `add_key`にFrameTimeを渡すとエラーで途中停止して、残骸が残ります。もう一度実行したときに、残った分を使い直せる作りにしてください。
- ScopedEditorTransactionで包んでおかないと、Ctrl+Zで戻せません。

### 4. 定型手順

DRY_RUN → バックアップ（専用フォルダ）→ 本実行 → 読み戻し確認、の順で進めます。

### 5. キーの値を書き換えたら傾き（タンジェント）も計算し直す

Pythonでキーの値だけを書くと、傾きのモードがAutoのままでも再計算されず、古い傾きが残ります。キーの間で行き過ぎて戻り、1フレームごとの速さが数倍の幅で揺れて、骨がガタガタしました。

これはv43.10〜v43.12のエディタでの話です。値を書いたら、前後のキーの差から傾きを入れ直してください。そして、曲線を半フレームごとになぞって、速さの揺れを確かめます。

### 6. 一括変更は「変えただけでは保存印が付かず保存されない」ことがある

v43のエディタで1,000を超えるアセットをまとめて変えたときは、すでにあるものの一部が、値を変えてもdirty印が付かず保存されませんでした。エディタを開き直すと、元に戻っていたわけです。

NiagaraのSetEmitterDataも、変更済みの印を付けません。Pythonで`modify()`してから保存してください。保存した件数と変更した件数の突き合わせ、ファイル時刻の確認は、毎回入れましょう。

### 7. キーの時刻はtickで渡す（1フレーム = 800 tick @ 24000）。フレーム数のままだと800分の1になる

マテリアルパラメータのキー時刻をフレーム数のまま渡したら、tickとして扱われました。後ろのほうのフレームのキーが1/800に縮んで、先頭の近くに保存されてしまいます。×800で入れ直して、読み戻すと元のキー時刻に戻りました。

途中でスクリプトが止まって、値だけ入り、シーケンスは変わらないこともあります。保存の前に、読み戻して時刻と値を数値で比べるステップを必ず入れてください。

PythonでTransformセクションの範囲を読む場合は、範囲を持たないセクションがRuntimeError（`Section does not have a start frame`）になります。tryで除いて読みましょう。

シーケンサーを開いたままだと、値を読んでもプレビュー値になります。Sequencer経由で変更した場合は、保存の前にシーケンサーを閉じてください。画質設定もEpicに戻します（Low / Mediumでは出るものが切り替わります）。

なお、Gameplay EventとCan BlendはPythonで触れません（[SequencerSessionBehavior](SequencerSessionBehavior.md)）。親が変わると、ワールド座標のキーは相対で読まれます。

### v43.00での変更

MCPに、Sequencer / IKリターゲッター / Exec Pythonのツールセットが追加されました。

## やってしまいがちなこと

トランザクションなしでシーケンスをまとめて変更すると、Ctrl+Zで戻せません。シーケンサーを開いたままスクリプトを流して、プレビュー値を本当の値として書き戻すことになるので、これも避けてください。

## 関連
- [SequencerSessionBehavior](SequencerSessionBehavior.md)
- [CharacterAnimationPlayback](CharacterAnimationPlayback.md)
- [CinematicSequenceDevice](CinematicSequenceDevice.md)
