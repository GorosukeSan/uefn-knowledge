# fort_ability_animation_element_span

> 要約: アビリティのタイムラインでアニメーションを再生する区間要素。`fort_ability_timeline_element_span` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_animation_element_span<native><public> := class<concrete>(fort_ability_timeline_element_span):
    @editable {}
    AnimationSequence<native><public>:animation_sequence = external {}

    @editable {}
    AnimationLayer<native><public>:play_animation_layer = external {}

    @editable_number(float) {MinValue := option {0.000000}}
    (/Fortnite.com/Abilities/fort_ability_animation_element_span:)EaseIn<native><public>:float = external {}

    @editable_number(float) {MinValue := option {0.000000}}
    (/Fortnite.com/Abilities/fort_ability_animation_element_span:)EaseOut<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AnimationSequence` `@editable` | `AnimationSequence<native><public>:animation_sequence = external {}` |  |
| `AnimationLayer` `@editable` | `AnimationLayer<native><public>:play_animation_layer = external {}` |  |
| `EaseIn` `@editable` | `(/Fortnite.com/Abilities/fort_ability_animation_element_span:)EaseIn<native><public>:float = external {}` |  |
| `EaseOut` `@editable` | `(/Fortnite.com/Abilities/fort_ability_animation_element_span:)EaseOut<native><public>:float = external {}` |  |
