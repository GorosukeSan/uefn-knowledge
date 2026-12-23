# sound_component

> 要約: サウンドコンポーネントの抽象基底クラス（`enableable` を実装）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
sound_component<native><public> := class<abstract><final_super><epic_internal>(component, enableable):
    @editable
    var<private> AutoPlay<native><public>:logic = external {}

    # Play the sound asset
    Play<native><public>()<predicts>:void

    # Stop the sound asset
    Stop<native><public>()<predicts>:void

    # Enable the sound component.
    Enable<override><native>():void

    # Disable the sound component.
    Disable<override><native>():void

    # Succeeds if the sound component is enabled, fails if it is disabled.
    IsEnabled<override><native>()<transacts><decides>:void

    @editable
    var<private> Enabled<native><public>:logic = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AutoPlay` `@editable` | `var<private> AutoPlay<native><public>:logic = external {}` |  |
| `Enabled` `@editable` | `var<private> Enabled<native><public>:logic = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Play](Play.md) | Play the sound asset |
| [Stop](Stop.md) | Stop the sound asset |
| [Enable](Enable.md) | Enable the sound component. |
| [Disable](Disable.md) | Disable the sound component. |
| [IsEnabled](IsEnabled.md) | Succeeds if the sound component is enabled, fails if it is disabled. |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接継承できない。

## 例
```verse
using { /Verse.org/SceneGraph }

Describe(S:sound_component):string =
    if (S.Enabled?, S.AutoPlay?) then "enabled + autoplay" else "other"
```
