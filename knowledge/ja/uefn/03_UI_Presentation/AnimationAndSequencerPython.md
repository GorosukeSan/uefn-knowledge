# Python でのアニメ生成・リターゲットと Level Sequence のキー編集

> 要約: UEFN のエディタ Python で AnimSequence を新規生成・リターゲットする手順と、Level Sequence のキーを書き換えるときの制約（読めない値、足せないチャンネル、傾きの再計算、保存印、キー時刻の単位）。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（5〜7 節はエディタでの記録。1〜4 節は手順の読み取りで未検証。各項目に版を併記）

## 問題 / 背景
- プレイヤー参照のマネキンは `Fortnite_M_Avg_Player_Skeleton` を使う。プロジェクトでコピーした骨格で作ったアニメは、そのままでは再生されない。
- Sequencer の Python API には、読めない値や足せないチャンネルがある。

## 解決策

### 1. AnimSequence を新規生成する手順（未検証: 手順の読み取り）
1. 姿勢の読み取り: `AnimPoseExtensions.get_reference_pose` / `get_bone_pose(…, WORLD|LOCAL)`、`get_anim_pose_at_frame`（無ければ `_at_time`、`AnimDataEvalType.RAW`）。
2. 生成: `AssetTools.create_asset(name, folder, AnimSequence, AnimSequenceFactory())`。
3. `anim.get_editor_property("controller")` で `open_bracket` → `initialize_model` / `set_frame_rate` / `set_number_of_frames` / `remove_all_bone_tracks` → `add_bone_curve`（無ければ `add_bone_track`）→ `set_bone_track_keys` → `close_bracket` → `save_asset`。
- バージョン差は `hasattr` で吸収する。元アニメは変更しない。同名のアセットが存在したら、overwrite フラグが無い限り中止する。

### 2. 骨格違いのリターゲット（未検証: 手順の読み取り）
- 骨ごとに「参照姿勢からのコンポーネント空間回転差分」を写す。ターゲットにしか無い骨は参照姿勢のままにし、pelvis だけ高さ比で移動させる。
- 骨名の大文字小文字の差に注意。骨の親子関係は MCP で取得して JSON にしておく。
- 体型差による手の重なりは残る。

### 3. Sequencer 操作の制約（未検証: 手順の読み取り）
- Gameplay Event トラックのキー時刻は Python から読めない（記録した値を使う）。
- v43.00 時点では、回転チャンネルだけのセクションに位置チャンネルを足す命令は無い。Additive セクションを足し、Z 以外の既定値（スケール 1 など）を消す。
- シーケンサーを開いたままだと、レベルの値がプレビュー値になる。スクリプトは前提値のチェックで止める。
- `add_key` に FrameTime を渡すとエラーで途中停止し、残骸が残る。再実行時に既存の残骸を使い直せる設計にする。
- `ScopedEditorTransaction` で包まないと、Ctrl+Z で戻せない。

### 4. 定型手順（未検証）
DRY_RUN → バックアップ（専用フォルダ）→ 本実行 → 読み戻し確認。

### 5. キーの値を書き換えたら傾き（タンジェント）も計算し直す（片側だけ確認（v43.10〜v43.12 エディタ））
- Python でキーの値だけ書くと、傾きのモードが Auto のままでも再計算されず、古い傾きが残る。キーの間で行き過ぎて戻り、1 フレームごとの速さが数倍の幅で揺れて、骨がガタガタした。
- 前後のキーの差から傾きを入れ直し、曲線を半フレームごとになぞって速さの揺れを確かめる。

### 6. 一括変更は「変えただけでは保存印が付かず保存されない」ことがある（片側だけ確認（v43.10〜v43.12 エディタ））
- 多数のアセットを一括変更したうち、既存の一部は、スクリプトで値を変えても dirty 印が付かず保存されなかった。エディタを開き直すと元に戻っていた。
- Niagara の `SetEmitterData` も変更済み印を付けない。Python で `modify()` してから保存する。
- 保存件数と変更件数の突き合わせ、ファイル時刻の確認を毎回入れる。

### 7. キーの時刻は tick で渡す（1 フレーム = 800 tick @ 24000）。フレーム数のままだと 800 分の 1 になる（片側だけ確認（v43.12 エディタ））
- マテリアルパラメータのキーの時刻をフレーム数のまま渡したところ、tick として扱われ、後ろのほうのフレームのキーが 1/800 に縮んで、先頭付近に入って保存された。×800 で入れ直し、読み戻しで元のキー時刻に戻ったことを確認した。スクリプトが途中で止まり、値だけ入ってシーケンスは変わらなかった例もある。保存の前に「読み戻して時刻・値を数値で比べる」ステップを必ず入れる。
- Python で Transform セクションの範囲を読むと、範囲を持たないセクションは `Section does not have a start frame` で RuntimeError になる。try で除外して読む。
- シーケンサーを開いたまま置き物を保存すると、プレビュー値が既定として保存される恐れがある（未検証: 実際に保存された事例は無い）。値の読み取りもプレビュー値になる。Sequencer 経由の変更を入れたら、保存の前にシーケンサーを閉じ、画質設定（Low / Medium で出る物の切り替え）を Epic に戻す。
- Gameplay Event・Can Blend は Python で触れない（[SequencerSessionBehavior](SequencerSessionBehavior.md)）。親が変わると、ワールド座標のキーが相対で読まれる（同ページ）。

### v43.00 での変更
- v43.00 で MCP に Sequencer / IK リターゲッター / Exec Python のツールセットが追加された。それ以前に手書きしたリターゲットや「Python で読めない」とした項目は、公式ツールで代替できる可能性がある（未検証（v43 以降で変わった可能性））。

## アンチパターン
- トランザクションなしでシーケンスを一括変更する。
- シーケンサーを開いたままスクリプトを流し、プレビュー値を本値として書き戻す。

## 関連
- [SequencerSessionBehavior](SequencerSessionBehavior.md)
- [CharacterAnimationPlayback](CharacterAnimationPlayback.md)
- [CinematicSequenceDevice](CinematicSequenceDevice.md)
