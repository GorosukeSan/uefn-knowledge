# fort_ability_sound_element_span

> 要約: 能力の一定の間、音を鳴らす要素です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
飛んでいる間の風切り音や、溜めている間のうなりのような、期間の決まった音に使います。鳴らしっぱなしにする場合も`EndTime := Inf`は避けて、長い秒数にします。一度鳴らすだけなら[sound_element_point](../fort_ability_sound_element_point/README.md)で足ります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_sound_element_span<native><public> := class<concrete>(fort_ability_timeline_element_span):
    @editable {}
    Sound<native><public>:sound_wave = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Sound` | `sound_wave` | 鳴らす音。 |

## 関連
- [fort_template_ability](../fort_template_ability/README.md)
