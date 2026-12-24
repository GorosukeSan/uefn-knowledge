# hearing_data
> 要約: 音の大きさ、出た場所、種類をまとめた値です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
2通りの場面で使います。1つは、[hearing_detection_event](../hearing_detection_event/README.md)の`HearingData`として受け取る場面です。もう1つは、[hearing_emitter_component](../hearing_emitter_component/README.md)の`Emit`に、自分で作って渡す場面です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

explosion_sound_tag := class(tag){}

EmitExplosion(Emitter:hearing_emitter_component):void =
    Sound := hearing_data:
        Loudness := 90.0
        Position := Emitter.Entity.GetGlobalTransform().Translation
        SoundTags := array{explosion_sound_tag{}}
    Emitter.Emit(Sound)
```

`Loudness`は省けません。`SoundTags`に種類を入れておくと、聞く側が[hearing_filter](../hearing_filter/README.md)で「爆発だけ」のように絞れます。

## 動きと注意点
`Loudness`は音源での大きさ（デシベル）です。離れるほど小さくなる値ではないので、遠い音を無視したいときは、`Position`までの距離も合わせて見ます。

この型はexperimentalなので、使った島は公開できません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Hearing perception data.
hearing_data<public> := class<castable>:
    # Loudness at the source, in decibels.
    Loudness<public>:float

    # Global position the sound came from, at observation time.
    Position<public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # Tags classifying this sound.
    SoundTags<public>:[]tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Loudness` | `float` | 音源での大きさ（デシベル）。作るときに必ず渡す。 |
| `Position` | `(/Verse.org/SpatialMath:)vector3` | 音が出た位置。 |
| `SoundTags` | `[]tag` | 音の種類を表すタグ。 |

## 関連
- [hearing_emitter_component](../hearing_emitter_component/README.md)
- [hearing_detection_event](../hearing_detection_event/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
