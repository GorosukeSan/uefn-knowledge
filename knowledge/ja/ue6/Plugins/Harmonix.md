# Harmonix: ゲームを曲の拍に同期させる（Music Clock・MIDI）

> 要約: 曲の拍に合わせてゲームを動かしたい、Music Clockが動かない、という場合のHarmonixの使い方を紹介します。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

## 何をするものか

HarmonixはMetaSoundの上でMIDIを扱うプラグインです。MIDIファイル（`UMidiFile`）の読み込みと、MIDIを流したり加工したりするMetaSoundノードがあります。サンプラー（Fusion Samplerと`UFusionPatch`）とエフェクト（Delay、Distortion、DJ Filter、Stutter、テープストップなど）も入っています。

中心になるのがMusic Clockです。`UMusicClockComponent`が、再生中の曲の「いま何小節何拍か」やテンポ、セクションをゲーム側に渡してくれます。

曲に合わせる方法は2つあります。MetaSoundの中だけで拍に合わせてTriggerを出すか、ゲーム側でMusic Clockを読んで、イベントや時刻の問い合わせに使うかです。

Harmonixと、依存するMusic EnvironmentはどちらもExperimentalで、既定は無効です。`.uproject`で有効にして再起動すれば使えて、MetaSoundも一緒に有効になります。

## 使い方

### 曲の拍でゲームを動かす

1. Harmonixを有効にします。
2. MetaSound Sourceを用意します。付属の`/Harmonix/Examples/Sources/MSS_MIDIMusicPlayer`を複製すると早いです。出力は`MIDI Clock`とStereo、入力は`MIDI File`・`Patch`・`Simple Loop`です。自分で組むなら、MIDI PlayerかMetronomeでMIDI Clockを作り、グラフの出力につなぎます。
3. アクターにAudioComponent（そのMetaSound）とMusic Clockコンポーネントを付けます。同じアクターにAudioComponentがあれば、参照の指定は不要で自動で使われます。
4. BeginPlayでAudioComponentのPlayとMusic Clockの`Start`を呼びます。
5. `BeatEvent` / `BarEvent`で見た目を動かします。

忘れやすいのが4の`Start`です。コンポーネントは自動では動かないので、呼んであげないと止まったままになります。

付属のMIDI（`/Harmonix/Examples/MIDI/MIDI_4bars_c4`）は120 BPM、4/4、8秒です。ループさせると、8秒ごとに頭へ戻ります。

```python
import unreal

world = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
for actor in unreal.GameplayStatics.get_all_actors_of_class(world, unreal.Actor):
    clock = actor.get_component_by_class(unreal.MusicClockComponent)
    if clock:
        clock.start()
        unreal.log(clock.get_current_beats_per_minute())
```

PythonからPIE中の時計を読む例ですが、このコードは試して確認していません。`Start`の直後のフレームはまだ停止扱いなので、値は次のフレーム以降に読んでください。

### 使い分け

| やりたいこと | 使うもの |
|---|---|
| 曲を鳴らして拍に合わせる | `DriveMethod = MetaSound`（既定）と出力`MIDI Clock` |
| 音を鳴らさずテンポだけ欲しい | `DriveMethod = WallClock`と`TempoMap`（MIDIファイル） |
| コードだけで作る | `CreateMetasoundDrivenMusicClock` / `CreateWallClockDrivenMusicClock` |
| マテリアルを拍で光らせる | Music TempometerコンポーネントとMaterial Parameter Collection |
| 入力の良し悪しを判定する | `GetDistanceToClosestBeat`（時刻の種類は`ExperiencedTime`） |
| 複数の仕組みで同じ時計を使う | `UMusicClockWorldSubsystem`の`AddTaggedClock` |

### 時刻の種類

問い合わせ関数には`Timebase`引数があるので、目的で選びます。

| 値 | 意味 | 使いどころ |
|---|---|---|
| `AudioRenderTime` | いま音を作っている位置 | 次の音楽イベントの予約 |
| `ExperiencedTime` | プレイヤーがいま聞いて見ている位置（遅延の校正済みなら） | 入力の判定 |
| `VideoRenderTime` | 画面に出る時刻。関数と拍イベントの既定 | 見た目の同期 |
| `RawAudioRenderTime` | なめらかにする前の値 | デバッグ |

拍イベントの時刻は、既定で`VideoRenderTime`です。入力の判定には`ExperiencedTime`を使いましょう。

校正をしていない状態では、VideoRender / AudioRender / Experiencedは同じ値になり、Rawだけが10〜40 msずれました。

## 仕組み

Music Clockは、MetaSoundの出力`MIDI Clock`の値をゲームスレッドで受け取ります。コンポーネント自身はTickせず、専用のサブシステムが毎フレーム更新します。

音の時刻との小さなずれは、再生速度を0.98〜1.02倍にして吸収します。60 ms（CVar `au.MusicClockComponent.MaxErrorSecondsBeforeJump`）を超えると、一気に飛びます。

Music Environmentは、タグ付きの時計の登録と「全体の基準の時計」をワールドごとに管理します。Music Clockは自分では登録しないので、`AddTaggedClock`か`PushGlobalMusicClockAuthority`を自分で呼んでください。空のタグは登録に失敗します。

UE6では、エンジン全体の`UMusicClockSourceManager`への登録は非推奨になりました。ワールドごとの`UMusicClockWorldSubsystem`を使います。

## 落とし穴

MetaSoundの出力名は、既定で`MIDI Clock`です。違う名前の場合は、`MetasoundOutputName`を合わせてください。

`MetasoundsAudioComponent`はエディタやPythonから書けません。同じアクターのAudioComponentを使うか、`ConnectToMetasoundOnAudioComponent`で接続します。

`UMidiFile`のテンポマップは、Pythonから読めません。

Harmonix専用のMCPツールはなく、Verseにも音楽の拍を取るAPIは見当たりません（2026-11のmain時点）。Experimentalなので、APIは変わる可能性があります。

## 確認したこと
- エディタで確認（PIE）: プラグインの有効化でMetaSoundも有効になること、付属のMetaSoundを複製して使えること、同じアクターのAudioComponentが自動で使われること。
- エディタで確認（PIE）: 付属のMIDIのループ、`Start`直後は停止扱いなこと、校正前の時刻の種類の値。
- エディタで確認（PIE）: 基準の時計への登録と、テンポマップがPythonから読めないこと。
- 未検証: Pythonで時計を読む例。

## 関連

- [MetaSound](MetaSound.md)
- [Sequencer_MovieRender](Sequencer_MovieRender.md)
