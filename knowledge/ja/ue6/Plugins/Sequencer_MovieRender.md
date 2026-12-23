# Sequencer / Movie Render: Python・MCP で組んで書き出し、Verse を呼ぶ

> 要約: UE6でシーケンスの作成から書き出しまでをPythonやMCPで自動化したい人向けです。フレーム番号の単位の混ざりや、Verseイベントがサーバーでしか呼ばれないことに注意が必要です。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

Sequencerはタイムライン編集の機能で、アセットはLevel Sequenceです。書き出しには、連番画像や動画を出すMovie Render Queue（MRQ）と、書き出し設定をノードグラフで書くMovie Render Graph（MRG）があります。EntitySequencerは、Scene Graphのエンティティをバインドして、Verseの関数を呼ぶトラックを足してくれます。

何を動かすかの指定は3系統あります。レベルのものを借りるPossessable、再生中だけ出すSpawnable、紐付け方を決めるCustom Bindingです。

## MCPとPythonでシーケンスを組む

```python
import unreal

LSB = unreal.LevelSequenceEditorBlueprintLibrary
Sections = unreal.MovieSceneSectionExtensions

sequence = LSB.create_level_sequence("/Game/Cine", "FlyThrough")  # 同名があると例外
sequence.set_display_rate(unreal.FrameRate(30, 1))
sequence.set_playback_range(0, 300)        # 終わりは含まない（0〜299）
LSB.open_level_sequence(sequence)          # サブシステムは開いているシーケンスに作用する

subsystem = unreal.get_editor_subsystem(unreal.LevelSequenceEditorSubsystem)
subsystem.add_actors_by_name(["Cube"])     # Transform トラックは自動で付く
cube = sequence.find_binding_by_name("Cube")
section = cube.find_tracks_by_type(unreal.MovieScene3DTransformTrack)[0].get_sections()[0]
channels = {str(c.channel_name): c for c in Sections.get_numeric_channels(section)}
Sections.add_double_key(channels["Rotation.Z"], unreal.FrameNumber(0), 0.0)
Sections.add_double_key(channels["Rotation.Z"], unreal.FrameNumber(299), 360.0,
                        interpolation=unreal.MovieSceneKeyInterpolation.LINEAR)
unreal.EditorAssetLibrary.save_loaded_asset(sequence)
```

シーケンスを作って、Cubeを1回転させるキーを打つ例です。この組み合わせでの実行は未検証ですが、個々の呼び方は確認しています。

サブシステムは開いているシーケンスに作用するので、先に`open_level_sequence`で開いてあげます。同じ名前のシーケンスがあると例外になります。

ツールセットは`SequencerScripting.*`と`LevelSequenceEditor.*`があります。トラック・セクション・キー・カメラ・再生の操作や、値の評価、シーケンスの検査ができます。

CineCameraを`add_actors`すると、Camera Cutトラックも自動で付きます。`set_camera_cut_binding`に渡すのは、`find_binding_by_name`が返すバインディングです。IDを渡すと型エラーになります。

## 書き出す（MRQ / MRG）

MovieRenderPipelineは既定で無効なので、有効にして再起動してください。

1. `MoviePipelineQueueSubsystem`のキューに`create_job_from_sequence`します。
2. `apply_default_configuration_type_to_job`を呼びます。`get_basic_config()`の`override_*`をTrueにしてから、出力先や解像度などを入れます。
3. `render_queue_with_executor(unreal.MoviePipelinePIEExecutor)`を呼びます。

新しいジョブの既定は、項目を絞った**Basic**設定です。この手順で、640×360のPNGを10フレーム書き出せました。

グラフを使う場合は`set_graph_preset`です。パストレーサー、時間方向のサンプル数、ウォームアップ、CVar、レイヤーごとの差し替えなどのノードがあります。パストレーサーのノードのクラス名は`MovieGraphPathTracerRenderPassNode`です。古い名前を書いた説明もあるので注意してください。

MovieRenderPipelineToolset（Experimental、既定で無効）は、専用ツールではなく手順の説明だけです。実際の操作は、Pythonの実行ツールでAPIを直接呼びます。

## シーケンスからVerseを呼ぶ

1. エンティティかコンポーネントに、引数も戻り値も無いメソッドを書きます。
2. Sequencerにエンティティをバインドして、Verseイベントトラックを足します。
3. キーに呼び先を指定します。MCPなら`GetVerseEndpoints`で候補を確かめて、`AddVerseEventKey`を呼びます。

呼ばれるのは**サーバーだけ**で、エディタのスクラブでは呼ばれません。バインドしたものが別のクラスのときは黙って飛ばされます。「呼ばれない」というときは、ログの`LogEntitySequencer`をVerboseにして調べましょう。

## フレーム番号の単位

データは、Level Sequence → MovieScene → バインディング → トラック → セクション → チャンネル → キーの順に入っています。フレーム番号はTick Resolution（既定24000 fps）で保存されて、UIではDisplay Rate（既定30 fps）で扱います。

ハマりやすいのは単位の混在です。範囲とキーはDisplay Rateですが、Pre-rollとPost-rollはTickです。また、範囲の終わりは含まれないので、上の例の0〜300は299フレームまでになります。

## そのほかの落とし穴

サブシステム系の操作は、先にシーケンスを開いてから使います。Pythonで作ったベクタトラックはチャンネル数が0なので、`SetNumChannelsUsed`を先に呼んでください。

MRGは、`override_*`を立ててから値を入れます（Python名では、boolの先頭の`b`が外れます）。アクター型クエリは完全一致なので、派生クラスは当たりません。何も当たらなくてもエラーにならないので、気づきにくいです。`add_labeled_edge`の戻り値は成否ではなく、既存の接続を切ったかどうかです。

MRQのキューは一時的なものです。残したい場合は、別アセットへコピーして保存します。書き出しを待つときは`time.sleep`を使わず、短い呼び出しで`is_rendering()`を確かめてください。

Verseイベントのキーは時刻順の番号で指します。キーを足し引きすると番号がずれるので、気を付けましょう。

## 確認したこと
- エディタで確認: MCPとPythonの操作、個々の呼び方、書き出しの既定設定とPNG10フレームの書き出し、フレーム番号の単位。
- ソースで確認: Verseイベントが呼ばれる範囲と、上に挙げていない内容。
- 未検証: Pythonの例を、この組み合わせで通して実行すること。

## 関連
- [MetaSound](MetaSound.md)
- [Niagara](Niagara.md)
