# fort_ability_particle_system_element_span

> 要約: タイムライン上の区間でパーティクルシステムを再生する要素。`fort_ability_timeline_element_span` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_particle_system_element_span<native><public> := class<concrete>(fort_ability_timeline_element_span):
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ParticleSystem` `@editable` | `ParticleSystem<native><public>:particle_system = external {}` |  |
| `ParticleAttachment` `@editable` | `var ParticleAttachment<native><public>:fort_ability_attach_socket = external {}` |  |
