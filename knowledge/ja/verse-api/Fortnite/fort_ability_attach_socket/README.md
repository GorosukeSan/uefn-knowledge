# fort_ability_attach_socket

> 要約: 能力のパーティクルを、体のどこに付けるかを選ぶ値です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
[particle_system_element_span](../fort_ability_particle_system_element_span/README.md)などの`ParticleAttachment`に入れます。`LeftHand`に付けたパーティクルは、腕を振っても瞬間移動しても手から出ていました（v44.10）。

選べるのは宣言にある7か所で、腰や背中はありません（v44.10時点）。パーティクルの向きは部位の骨に合わせて変わります。上へ出る素材を`Head`に付けると横へ飛ぶことがあるので、向きは素材の側で直してください。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_attach_socket<native><public> := enum<open>:
    Root
    LeftHand
    RightHand
    Head
    Chest
    LeftFoot
    RightFoot
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）
