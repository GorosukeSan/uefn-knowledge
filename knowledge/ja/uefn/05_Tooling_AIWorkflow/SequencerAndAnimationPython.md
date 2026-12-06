# Python で Sequencer とアニメーションを扱うときの制約と手順

> 要約: MCP で扱えない Sequencer のキー編集や、骨格の違うアニメ・ポーズの生成を UEFN 内 Python で行うときの注意点。v43.00 では MCP に Sequencer の Toolset（`animation_toolset.*`）があり、トラック・キーの基本操作はそちらでできる（[McpCapabilityMatrix](McpCapabilityMatrix.md) の「Sequencer の編集」）。先にそちらで済むか確認する。IK リターゲッターの Toolset は v43.00 時点では一覧に見当たらない。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（節ごとに印を付ける。エディタでの観察が中心）

## 問題 / 背景
- Sequencer の Gameplay Event トラックのキー時刻は Python から読めない。
- 回転チャンネルだけのセクションに位置チャンネルを足す命令が無い。
- シーケンサーを開いたままだと、レベルの値がプレビュー値になる。
- `add_key` に FrameTime を渡すとエラーで途中停止し、追加済みのキーが残骸として残る。
- 骨名が同じでも親子関係が違う骨格では、skeleton を差し替えるだけでは肩や首がずれる。MCP では skeleton を書き換えられない。

## 解決策

### Sequencer
- レベルシーケンスを Python で作ってデバイスに渡す（片側だけ確認・v43.00）:
  ```python
  # 断片（`device` はシネマティックシーケンスデバイスのアクタ）
  import unreal
  at = unreal.AssetToolsHelpers.get_asset_tools()
  seq = at.create_asset("LS_Sample", "/<Proj>/Sequences", unreal.LevelSequence, unreal.LevelSequenceFactoryNew())
  seq.set_playback_end_seconds(3.5)
  device.set_editor_property("sequence", seq)   # device = シネマティックシーケンスデバイスのアクタ
  unreal.EditorAssetLibrary.save_asset(seq.get_path_name())
  ```
  - シネマティックシーケンスデバイスの Sequence は MCP の `SetClassicDeviceOption` では選べない（許可値が空で返る）。Python の `set_editor_property("sequence", …)` なら入る。
  - 実行時の `GetSequenceLength()` は、`set_playback_end_seconds` で決めた長さ（秒）を返した（3.5 秒で 3.5）。
  - `EditorAssetLibrary` は旧ライブラリで、[UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md) では非推奨とされている。ここでは UEFN で確かめた形のまま使う。
- 手順を定型化: 変更内容を表示するだけの試行 → 対象アセットのバックアップ → 本実行 → 読み戻し。
- 本実行は `ScopedEditorTransaction` で包む（包まないと Ctrl+Z で戻せない）。
- 実行前にレベルの前提値をチェックし、シーケンサーが開いていてプレビュー値になっていたら止める。
- 読めない Event キー時刻は、作業記録に残した値を使う。
- 位置チャンネルが要るときは Additive セクションを足し、使わないチャンネルの既定値（スケール 1 など）を消す。
- 途中停止に備え、再実行時に既存の残骸キーを使い直す（重複追加しない）設計にする。

### Python でキーを書くときの追加の癖（片側だけ確認・v43.10〜v43.12）
- **時刻は tick で渡す**（24000 の分解能で 1 フレーム = 800 tick）。マテリアルパラメータのキーの時刻をフレームのまま渡すと tick として扱われ、大きなフレーム番号が数フレーム目付近に入って保存された。`×800` で入れ直し、意図した時刻が読み戻せたことを確認した。書きかけのスクリプトが途中で止まり、値だけ入ってシーケンスは変わらなかった例もある。保存の前に時刻と値を数値で読み戻して比べる。

```python
TICKS_PER_FRAME = 800  # 24000 の分解能で 1 フレーム = 800 tick

def frame_to_tick(frame):
    return frame * TICKS_PER_FRAME
```

- **値だけ書き換えたら、曲線の傾き（タンジェント）も計算し直す**。傾きのモードが Auto でも再計算されず、古い軌道のときの傾きが残る。キーの間で行き過ぎて戻り、1 フレームごとの速さが大きく揺れて骨がガタガタした。前後キーの差から傾きを入れ直し、曲線を半フレームごとになぞって速さの揺れを確かめる。
- **親を変えると、ワールド座標のキーが相対として読まれて飛ぶ**。オブジェクトを別の親の子へ移したあと、Transform キーに入っていたワールド座標が相対として読まれ、遠くへ飛んだ。キーなしでもトランスフォームトラックの初期値が位置を決めることがある。実測は「シーケンサーで親からの相対を測る」。
- **シーケンサーで開いたまま**だと、Python で読む actor の色・表示や、置き物の保存が、そのシーケンスのプレビュー値を拾う（未検証: 実際に保存された事例は無い。運用上の申し送り）。Sequencer 経由の変更を入れた後は、保存の前にシーケンサーを閉じる。画質設定で出し分ける物（Low / Medium だけ出る物）は、画質設定を Epic（最高）に戻す。「置いたままの値と比べる下調べ」も、別のシーケンスを開いているとそのプレビュー値を読んでしまう。
- Python から読めないもの（Gameplay Event キーの時刻など）は [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md) の 6。表示切り替えのキーは、エディタで効いても実機のセッションで効かないことがある（理由は不明）。表示を切り替える作りは、実機のセッションでの確認までを完了条件にする。
- キーを持たない区間の範囲を読むと例外になる（`Section does not have a start frame`）。範囲を持たないセクションは try で除外して読む。

### アニメーション生成（元アセットは変えない）
```python
# 断片・未検証（UEFN にあると確かめた API ではない。`asset_tools`・`tracks`・`rate`・`n` などは未定義）
anim = asset_tools.create_asset(name, folder, unreal.AnimSequence, unreal.AnimSequenceFactory())
ctrl = anim.get_editor_property("controller")
ctrl.open_bracket("generate")
ctrl.initialize_model(); ctrl.set_frame_rate(rate); ctrl.set_number_of_frames(n)
ctrl.remove_all_bone_tracks()
for bone, keys in tracks.items():
    ctrl.add_bone_curve(bone)          # 無ければ add_bone_track（hasattr で吸収）
    ctrl.set_bone_track_keys(bone, keys.pos, keys.rot, keys.scale)
ctrl.close_bracket()
unreal.EditorAssetLibrary.save_asset(anim.get_path_name())
```
- 姿勢の読み取り: `AnimPoseExtensions.get_reference_pose` / `get_bone_pose(…, WORLD|LOCAL)`、`get_anim_pose_at_frame`（無ければ `_at_time`、`AnimDataEvalType.RAW`）。API 差は `hasattr` で吸収する。
- リターゲット: 骨ごとに「参照姿勢からのコンポーネント空間での回転差分」を移す。ターゲットにしか無い骨は参照姿勢、腰（pelvis）だけ高さ比で移動。
- 同名アセットがあれば overwrite フラグが無い限り中止する。
- 骨の回転軸は分からない前提で、ポーズは角度ではなく「この骨をこの方向へ向ける」で指定し、手足は 2 ボーン IK で目標へ届かせる。

### Verse との連携
- Verse から手のボーン位置は取れない。スクリプトで計測して @editable に入れる。
- `GetTransform()` の位置はキャラクターのカプセル中心である点に注意。

## アンチパターン
- 元のアニメの skeleton を差し替える。
- トランザクション・バックアップなしで Sequencer を書き換える。
- シーケンサーを開いたまま前提値を読む。

## 関連
- [McpCapabilityMatrix](McpCapabilityMatrix.md)、[McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)、[McpWriteVerification](McpWriteVerification.md)
