# fort_ability_particle_system_element_span

> 要約: タイムライン上の区間でパーティクルシステムを再生する要素。`fort_ability_timeline_element_span` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_particle_system_element_span<native><public> := class<concrete>(fort_ability_timeline_element_span):
    @editable {}
    ParticleSystem<native><public>:particle_system = external {}

    @editable {}
    var ParticleAttachment<native><public>:fort_ability_attach_socket = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ParticleSystem` `@editable` | `ParticleSystem<native><public>:particle_system = external {}` |  |
| `ParticleAttachment` `@editable` | `var ParticleAttachment<native><public>:fort_ability_attach_socket = external {}` |  |

## 実機での挙動
- Verse だけで素材を渡し、キャラクターの部位に出せる。`EndTime := Inf` はすぐ終わる（確認済み（v44.10 実機））。→ AbilityParticles
