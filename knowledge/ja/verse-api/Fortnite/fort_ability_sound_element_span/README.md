# fort_ability_sound_element_span

> 要約: タイムライン上の区間でサウンドを鳴らす要素。`fort_ability_timeline_element_span` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_sound_element_span<native><public> := class<concrete>(fort_ability_timeline_element_span):
    @editable {}
    Sound<native><public>:sound_wave = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Sound` `@editable` | `Sound<native><public>:sound_wave = external {}` |  |
