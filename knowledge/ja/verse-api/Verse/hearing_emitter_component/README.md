# hearing_emitter_component

> 要約: entityを「聞かれる側」にするcomponent。鳴り続ける音と、1回だけの音の両方を出せる。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
[hearing_detector_component](../hearing_detector_component/README.md)に気付いてほしいentityに付けます。出し方は2つあるので、音の種類で選びます。

- **鳴り続ける音**: `PassiveEmissionEnabled`をtrueにしておきます。エンジン音のように、近くにいる間ずっと聞こえる物に使います
- **1回だけの音**: [Emit](Emit.md)を呼びます。足音や爆発のように、その瞬間だけ気付かせる物に使います

## 使い方
`PassiveEmissionEnabled`は初期値がfalseで、エディタからは変えられません。鳴り続ける音を使うときは、付けたあとにVerseでtrueにします。

鳴り続ける音の大きさは`PassiveEmissionLoudness`、種類は`PassiveEmissionSoundTags`で決めます。タグを付けておくと、聞く側のフィルターで「爆発だけに反応する」のような絞り込みができます。`PassiveEmissionLoudness`には初期値が無いので、Verseで作るときは必ず渡します。

`Emit`には、音量と位置を入れた[hearing_data](../hearing_data/README.md)を渡します。`PassiveEmissionEnabled`がfalseでも届くので、普段は静かにしておき、必要なときだけ音を出せます。

## 動きと注意点
v44.00で、検出箱の中から`Loudness`を80にして`Emit`すると、`Instant`のイベントが1件届きました。`Instant`は始まりだけで、`Inactive`は来ません。受け取る側は、終わりを待たない作りにします。

手に持った道具の音を持ち主の音として扱いたい場合は、[GetRepresentedEntity](GetRepresentedEntity.md)を上書きします。

このcomponentはexperimentalなので、使った島は公開できません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Marks an entity as something that can be heard.
hearing_emitter_component<native><public> := class<final_super>(component, spatial_sense_emitter):
    # Whether passive emission is active.
    # When true, this emitter is discoverable by hearing detectors via its passive channel.
    # Emit pulses are unaffected.
    var PassiveEmissionEnabled<public>:logic = external {}

    @editable
    # Passive Loudness at the source, in decibels.
    var PassiveEmissionLoudness<public>:float

    @editable
    # Passive emission Tags applied to this emitter's sound.
    var PassiveEmissionSoundTags<public>:[]tag = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}

    # Returns the entity this emitter attributes perceptions to.
    # Override for dynamic attribution.
    # Defaults to the emitter's own entity.
    GetRepresentedEntity<public>()<transacts>:entity_handle = external {}

    # Returns this emitter's passive hearing_data.
    GetPassiveHearingData<public>()<transacts>:hearing_data = external {}

    # Fires a one-shot hearing_detection_event with DetectionState = Instant to overlapping detectors, carrying the given SenseData.
    # Fires regardless of PassiveEmissionEnabled.
    Emit<public>(SenseData:hearing_data):void = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | 説明 |
| --- | --- | --- |
| `PassiveEmissionEnabled` | `var PassiveEmissionEnabled<public>:logic = external {}` | 鳴り続ける音を出すか。`Emit`には影響しない。 |
| `PassiveEmissionLoudness` `@editable` | `var PassiveEmissionLoudness<public>:float` | 鳴り続ける音の大きさ（デシベル）。 |
| `PassiveEmissionSoundTags` `@editable` | `var PassiveEmissionSoundTags<public>:[]tag = external {}` | 鳴り続ける音に付けるタグ。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) | 始まりに呼ばれる。 |
| [OnEndSimulation](OnEndSimulation.md) | 終わりに呼ばれる。 |
| [GetRepresentedEntity](GetRepresentedEntity.md) | 音を、どのentityのものとして扱うかを返す。上書きできる。 |
| [GetPassiveHearingData](GetPassiveHearingData.md) | 鳴り続ける音の、いまの`hearing_data`を返す。 |
| [Emit](Emit.md) | 重なっているdetectorへ、1回だけの音を届ける。 |

## 関連
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
