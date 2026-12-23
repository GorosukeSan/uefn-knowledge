# fort_ability_sound_element_point

> 要約: タイムライン上の一点でサウンドを鳴らす要素。`fort_ability_timeline_element_point` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_sound_element_point<native><public> := class(fort_ability_timeline_element_point):
    @editable {}
    Sound<native><public>:sound_wave = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Sound` `@editable` | `Sound<native><public>:sound_wave = external {}` |  |
