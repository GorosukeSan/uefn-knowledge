# fort_ability_particle_system_element_span

> 要約: 手や頭などの部位に、一定の間パーティクルを付けておく要素です。体の動きに付いてきます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
エディタでプレハブを用意しなくても、Verseだけで体の部位にパーティクルを付けられます。オーラ、燃える拳、足跡の光などに向いています。

```verse
Aura := fort_ability_particle_system_element_span:
    ParticleSystem := Asset
    ParticleAttachment := fort_ability_attach_socket.RightHand
    BeginTime := 0.0
    EndTime := 6.0
```

プロジェクトの素材`NS_Foo`は、`NS_Foo_asset`という名前で`ParticleSystem`に入れます。ボタンで出し入れする完全な例は[部位にパーティクルを付ける](../../../uefn/02_SceneGraphDesign/AbilityParticles.md)にあります。

## 動きと注意点
`EndTime := 6.0`にすると6秒で消え、両手に同時に付けることもできました（v44.10）。`EndTime := Inf`はすぐに終わるので、出し続けるなら長い秒数を入れて`Cancel`で止めます。

パーティクルの色や量を実行中に変える方法はありません（v44.10時点）。値を動かしたい場合は、`particle_system_component`をentityに付ける方法を使います。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ParticleSystem` | `particle_system` | 出すパーティクル。 |
| `ParticleAttachment` | `fort_ability_attach_socket` | 付ける部位（[fort_ability_attach_socket](../fort_ability_attach_socket/README.md)）。 |
