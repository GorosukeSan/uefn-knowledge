# MetaSound: 音をノードグラフで作る（Builder・MCP・Verse の sound_component）

> 要約: UE6でMetaSoundを組んでいて「音が止まらない」「繋いだ線が消えた」「Stopした音が鳴り直せない」と困る人向けに、原因と書き方をまとめています。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

MetaSoundは、音をDSPグラフで作る仕組みです。UE6でも既定で有効になっています。

| 種類 | 役目 |
|---|---|
| MetaSound Source | 単体で鳴る音。AudioComponentやPlay Soundでそのまま使える |
| MetaSound Patch | 他のグラフに置く部品。単体では鳴らない |
| プリセット | 親の構造を引き継ぎ、入力の既定値だけを変えられる |

グラフはブロック単位で実行されます。既定は100 Hzで、サンプルレートはデバイスの値、無ければ48000です。音楽向けのノードは[Harmonix](Harmonix.md)にあります。

## ワンショットの音が残り続ける

**ワンショットかどうかは`UE.Source.OneShot`インターフェイスの有無だけで決まります。** 音の長さで勝手に止まることはなく、`OnFinished`が発火して初めて止まります。

そのため、ワンショットで`OnFinished`を繋ぎ忘れると、ボイスが残り続けます。ループ音の場合は、このインターフェイスを外します。OneShotを残したままだと、AudioComponentが無いときはリークします。

## 外から値を入れる

グラフ入力の名前が、そのままパラメータ名になります。AudioComponentの`Set Float Parameter`、`Set Parameters`、`Execute Trigger Parameter`などで送ります。

注意したいのは、名前や型が合わないパラメータが黙って捨てられることです。「送っているのに効かない」という場合は、`au.MetaSound.Parameter.EnableWarningOnIgnoredParameter 1`で警告を出してみましょう。

コンストラクタ入力は、音を作るときに1回だけ読まれるので、再生中に変えても効きません。次回以降の既定値は、iniかコンソールの`au.MetaSound.AddDefaultOverride <アセット> <入力> <値>`で上書きできます。再生中の音だけ変えたい場合は`au.MetaSound.SetInputParameter`です。

## よく使う組み方

次の組み方は、どれも未検証です。

- **ランダムな一発音**: `OnPlay` → `Random (Float)` → Wave Playerの`Pitch Shift`。Wave Playerの`On Finished` → `OnFinished`。
- **合成のビープ**: `Sine`と`AD Envelope`を掛けて出力し、`On Done` → `OnFinished`。
- **距離でこもらせる**: `UE.Attenuation`インターフェイスの`Distance`を`Map Range`に通し、ローパスのカットオフへ。
- **テンポに合わせる**: `BPM To Seconds` → `Trigger Repeat`の`Period`。

テンポに合わせて小節の頭から始めたい場合は、Quartzの`PlayQuantized`を使います。UE6では`AudioMixerBlueprintLibrary`、Pythonでは`unreal.AudioMixerLibrary`にあります。

## Pythonで作る

```python
import unreal

builders = unreal.get_engine_subsystem(unreal.MetaSoundBuilderSubsystem)
# 多くの関数は「値, 結果」のタプルを返す。False はループ音（OneShot なし）
builder, on_play, on_finished, audio_outs, result = builders.create_source_builder(
    "MyTone", unreal.MetaSoundOutputAudioFormat.MONO, False)

class_name = unreal.MetasoundFrontendClassName()
class_name.set_editor_property("namespace", "UE")
class_name.set_editor_property("name", "Sine")
class_name.set_editor_property("variant", "Audio")
sine, _ = builder.add_node_by_class_name(class_name)

audio, _ = builder.find_node_output_by_name(sine, "Audio")
builder.connect_nodes(audio, audio_outs[0])

editor = unreal.get_editor_subsystem(unreal.MetaSoundEditorSubsystem)
asset, _ = editor.build_to_asset(builder, "me", "MS_Tone", "/Game/Audio")
# build_to_asset は保存しない
unreal.EditorAssetLibrary.save_loaded_asset(asset)
```

サイン波を鳴らすだけのMetaSoundを、Pythonで組んでアセットにする例です。多くの関数は「値, 結果」のタプルを返します。`build_to_asset`は保存までしてくれないので、最後に`save_loaded_asset`を呼んでいます。

## AIツール（MCP）で作る

`MetaSoundToolset`（Experimental、エディタ専用、既定で無効）を使うと、ノード検索、グラフの作成と編集、アセット化ができます。

ピン名は推測せずに、`DescribeNodeClass`で読んでから使ってください。一括の`Connect`は先に全部を検証するので、1本でも名前が違うと何も適用されません。

**開いているアセットにAttachしたbuilderへ`BuildToAsset`すると、複製ができてしまいます。** 元のアセットを直したいときは`CommitBuilderToAsset`を使ってください。プリセットのbuilderでは構造を変えられず、変えられるのは既定値だけです。

## 繋ぐときの注意

**入力ピンに繋げる線は1本だけです。** 2本目を繋いでもエラーにはならず、前の接続と置き換わります。複数のTriggerをまとめたい場合は、`Trigger Any`などを使います。

ほかに引っかかりやすいのは次の4つです。

- 閉路は接続できても、ビルドで失敗します。Delayed Getで切ります。
- Timeとfloatは直接つなげません（変換ノードが要ります）。
- MCPの`Connect`は向きを型でしか見ないので、逆向きでも通ることがあります。
- `Trigger Repeat`の`Num Repeats`は0が無限です。

## Verseのsound_component

エディタでサウンドとプリセットの元を選ぶと、MetaSoundのプリセットが作られ、`sound_component`の派生として付きます。Verseからは`Play()` `Stop()` `Enable()` `Disable()`を呼びます。

| 操作 | 動き |
|---|---|
| シミュレーション開始 | 有効でAutoPlayがtrueなら再生する |
| `Play()` | 無効なら何もしない |
| `Enable()` | すでに有効なら何もしない。無効から有効になったときは、AutoPlayがtrueなら再生する |
| `Disable()` | 停止する |

ハマりやすいのは、有効なまま`Stop()`した音です。`Enable()`を呼んでも何も起きないので、鳴らし直すには`Play()`を呼びます。`AutoPlay=false`の音は、`Disable()` → `Enable()`としても鳴りません。

また、専用サーバーでは何も鳴りません。再生するのはクライアントです。

## 調整と移行のメモ

Print LogノードはShippingでも消えません。AudioComponentの音量を0にすると、グラフが回りませんでした。音を消して確かめたい場合は`au.MuteAudio 1`を使いましょう。

性能面ではWave Playerのデコードが重いので、聞こえない音は止めるのがオススメです。使わないノードも実行されるので、消しておきます。CPUは`UMetasoundGeneratorHandle`で測れます。

UE5系のC++ノードを移す場合、`FAudioBuffer`の`GetData()` / `Num()`は`GetView()` / `GetOrCreateView()`に置き換えます（6.0で非推奨）。グラフのController系APIは、Builder APIに置き換えます（5.8）。

## 確認したこと
- エディタで確認: パラメータの警告、Pythonで作る例、`MetaSoundToolset`の操作。
- エディタで確認: 2本目の接続が置き換わること、音量0でグラフが回らないこと。
- ソースで確認: `sound_component`の挙動と、上に挙げていない内容。
- 未検証: 「よく使う組み方」の4つ。

## 関連
- [Harmonix](Harmonix.md)
- [Sequencer_MovieRender](Sequencer_MovieRender.md)
