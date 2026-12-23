# Python で Sequencer とアニメーションを扱うときの制約と手順

> 要約: MCPでは足りないSequencerのキー編集や、骨格の違うアニメ作りをUEFN内のPythonでやるときに、キーが飛ぶ・残骸が残る、とならないための注意です。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（節ごとの内訳は「確認したこと」。エディタでの観察が中心）

## 先にMCPで済むか確認
v43.00のMCPには、SequencerのToolset（`animation_toolset.*`）があります。トラックやキーの基本操作はそちらでできるので、先に確認してみましょう（[McpCapabilityMatrix](McpCapabilityMatrix.md)の「Sequencerの編集」）。IKリターゲッターのToolsetは、v43.00時点では一覧に見当たりません。

Pythonでやる場合は、次のようなところでつまずきやすいです。

- Gameplay Eventトラックのキー時刻は、Pythonから読めません。
- 回転チャンネルだけのセクションに、位置チャンネルを足す命令がありません。
- シーケンサーを開いたままだと、レベルの値がプレビュー値になります。
- `add_key`にFrameTimeを渡すとエラーで途中停止して、追加済みのキーが残骸として残ります。
- 骨の名前が同じでも親子関係が違う骨格では、skeletonを差し替えるだけだと肩や首がずれます。MCPではskeletonを書き換えられません。

## 扱い方

### Sequencer
レベルシーケンスをPythonで作ってデバイスに渡す場合は、下のように書けます。

  ```python
  # 断片（`device` はシネマティックシーケンスデバイスのアクタ）
  import unreal
  at = unreal.AssetToolsHelpers.get_asset_tools()
  seq = at.create_asset("LS_Sample", "/<Proj>/Sequences", unreal.LevelSequence, unreal.LevelSequenceFactoryNew())
  seq.set_playback_end_seconds(3.5)
  device.set_editor_property("sequence", seq)   # device = シネマティックシーケンスデバイスのアクタ
  unreal.EditorAssetLibrary.save_asset(seq.get_path_name())
  ```

シネマティックシーケンスデバイスのSequenceは、MCPの`SetClassicDeviceOption`では選べません（許可値が空で返ります）。Pythonの`set_editor_property("sequence", …)`なら入ります。実行時の`GetSequenceLength()`は、`set_playback_end_seconds`で決めた長さ（秒）を返しました（3.5秒で3.5です）。

`EditorAssetLibrary`は旧ライブラリで、[UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)では非推奨とされています。ここではUEFNで確かめた形のまま使います。

手順は定型にしておきます。変更内容を表示するだけの試行、対象アセットのバックアップ、本実行、読み戻し、の順です。本実行は`ScopedEditorTransaction`で包んであげます。包まないと、Ctrl+Zで戻せません。

実行前にはレベルの前提値をチェックして、シーケンサーが開いていてプレビュー値になっていたら止めます。読めないEventキーの時刻は、作業記録に残した値を使います。

位置チャンネルが要るときは、Additiveセクションを足して、使わないチャンネルの既定値（スケール1など）を消します。途中で止まることに備えて、再実行時は残った残骸キーを使い直し、重複して足さない作りにしておきましょう。

### Pythonでキーを書くときの追加の癖
時刻はtickで渡します（24000の分解能で1フレーム = 800 tick）。マテリアルパラメータのキーの時刻をフレームのまま渡したら、tickとして扱われて、大きなフレーム番号が数フレーム目の辺りに保存されました。`×800`で入れ直すと、狙った時刻が読み戻せました。

```python
TICKS_PER_FRAME = 800  # 24000 の分解能で 1 フレーム = 800 tick

def frame_to_tick(frame):
    return frame * TICKS_PER_FRAME
```

書きかけのスクリプトが途中で止まって、値だけ入ってシーケンスは変わらなかった例もあります。保存の前に、時刻と値を数値で読み戻して比べてください。

値だけ書き換えたときは、曲線の傾き（タンジェント）も計算し直します。傾きのモードがAutoでも再計算されず、古い軌道の傾きが残るからです。実際、キーの間で行き過ぎて戻り、1フレームごとの速さが大きく揺れて骨がガタガタしました。前後のキーの差から傾きを入れ直して、曲線を半フレームごとになぞって速さの揺れを確かめます。

親を変えるときも注意です。オブジェクトを別の親の子へ移すと、Transformキーに入っていたワールド座標が相対として読まれて、遠くへ飛びました。キーがなくても、トランスフォームトラックの初期値が位置を決めることがあります。実測するなら、シーケンサーで親からの相対を測ります。

シーケンサーで開いたままだと、Pythonで読むactorの色や表示、置き物の保存が、そのシーケンスのプレビュー値を拾います。実際に保存された事例はないので未検証ですが、運用上の申し送りにしています。Sequencer経由の変更を入れた後は、保存の前にシーケンサーを閉じてください。

画質設定で出し分ける物（Low / Mediumだけ出る物）がある場合は、画質設定をEpic（最高）に戻します。「置いたままの値と比べる下調べ」も、別のシーケンスを開いているとプレビュー値を読んでしまいます。

Pythonから読めないもの（Gameplay Eventキーの時刻など）は、[McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)の6にまとめています。表示切り替えのキーは、エディタで効いても実機のセッションで効かないことがあります（理由はわかっていません）。表示を切り替える作りは、実機のセッションで確認できて初めて完了としてください。

キーを持たない区間の範囲を読むと、例外になります（`Section does not have a start frame`）。範囲を持たないセクションは、tryで除外して読みます。

### アニメーション生成（元アセットは変えない）
下はアニメを新しく作るコードの断片です。UEFNにあると確かめたAPIではないので、未検証として読んでください。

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

姿勢の読み取りには、`AnimPoseExtensions.get_reference_pose` / `get_bone_pose(…, WORLD|LOCAL)`、`get_anim_pose_at_frame`を使います（無ければ`_at_time`、`AnimDataEvalType.RAW`です）。APIの差は`hasattr`で吸収します。

リターゲットでは、骨ごとに「参照姿勢からのコンポーネント空間での回転差分」を移してあげます。ターゲットにしかない骨は参照姿勢にして、腰（pelvis）だけ高さの比で移動します。同じ名前のアセットがある場合は、overwriteフラグがない限り中止します。

骨の回転軸はわからない前提で、ポーズは角度ではなく「この骨をこの方向へ向ける」で指定します。手足は2ボーンIKで目標へ届かせます。

### Verseとの連携
Verseから手のボーン位置は取れないので、スクリプトで計測して@editableに入れます。また、`GetTransform()`の位置はキャラクターのカプセル中心なので、注意してください。

## やりがちな失敗
- 元のアニメのskeletonを差し替える。
- トランザクションもバックアップもなしで、Sequencerを書き換える。
- シーケンサーを開いたまま前提値を読む。

## 確認したこと
- 片側だけ確認（v43.00）: レベルシーケンスを作ってデバイスに渡す方法。
- 片側だけ確認（v43.10〜v43.12）: 「Pythonでキーを書くときの追加の癖」の内容。
- 未検証: プレビュー値が実際に保存されるか（事例はありません）。
- 未検証: アニメーション生成のコード（UEFNにあると確かめたAPIではありません）。

## 関連
- [McpCapabilityMatrix](McpCapabilityMatrix.md)、[McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)、[McpWriteVerification](McpWriteVerification.md)
