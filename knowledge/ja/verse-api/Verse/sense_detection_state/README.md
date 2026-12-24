# sense_detection_state

> 要約: 見える・聞こえるなどの検出が、始まったのか、終わったのか、一瞬だけだったのかを表す列挙型です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

[sense_detection_event](../sense_detection_event/README.md)の`DetectionState`で読みます。

| 値 | 意味 | 届く場面 |
| --- | --- | --- |
| `Active` | 検出が始まった | 視界に入った、鳴り続ける音の範囲に入った、触れた |
| `Inactive` | 検出が終わった | 視界から外れた、音の範囲を出た、離れた |
| `Instant` | 一瞬だけの検出 | [hearing_emitter_component](../hearing_emitter_component/README.md)の`Emit`で出した音 |

`Instant`には終わりの知らせがありません。「`Active`で印を付けて、`Inactive`で消す」という作りで`Instant`も一緒に扱うと、印が残ったままになります。

```verse
case (Detection.DetectionState):
    sense_detection_state.Active => ShowMark()
    sense_detection_state.Inactive => HideMark()
    # Instant と、あとから増えるかもしれない値
    _ => {}
```

値があとから増えることのある`enum<open>`なので、`case`には`_`の分岐も書きます。`<decides>`でない関数では、書かないとエラー3512になります。イベントを受け取る所からの全体は、[sight_detection_eventのサンプル](../sight_detection_event/README.md)にあります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Detection lifecycle stage carried on every perception event.
sense_detection_state<native><public> := enum<open>:
    # Continuous detection begins.
    Active
    # Continuous detection ends.
    Inactive
    # A single fire-and-done detection with no begin/end pairing.
    Instant
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関連
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
