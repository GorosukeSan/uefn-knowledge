# fort_ability_animation_element_span

> 要約: 能力の間、キャラクターにアニメーションを再生させる要素です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
剣を振る、溜めのポーズを取るなど、能力に合わせて体を動かすときに使います。振りの途中で当たるようにするには、同じ能力に[fort_ability_damage_point](../fort_ability_damage_point/README.md)を入れて`Time`を合わせます。

`EaseIn`と`EaseOut`は、ふだんの姿勢との間をつなぐ秒数です。0にすると急に切り替わります。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AnimationSequence` | `animation_sequence` | 再生するアニメーション。 |
| `AnimationLayer` | `play_animation_layer` | どの層で再生するか。上半身だけ動かす、などを選びます。 |
| `EaseIn` | `float` | 始まりのつなぎの秒数。 |
| `EaseOut` | `float` | 終わりのつなぎの秒数。 |

## 関連
- [fort_template_ability](../fort_template_ability/README.md)
