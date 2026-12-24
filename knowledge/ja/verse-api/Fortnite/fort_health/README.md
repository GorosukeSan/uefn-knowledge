# fort_health

> 要約: Fortniteのキャラクターの「体力」にあたるプールです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/FortHealthPipeline`

## 使いどころ
プレイヤーは最初から持っているので、作る場面はほとんどありません。[health_component](../../UnrealEngine/health_component/README.md)から、専用のタグで取り出して読みます。

```verse
if:
    Health := Body.GetComponent[health_component]
    Pool := Health.GetHealthPool[fort_health_tag]
then:
    Print("体力: {Pool.CurrentValue} / {Pool.MaxValue}")
```

並びはオーバーシールド、シールド、体力の順で、体力は最後です（v44.00）。順番は変わることがあるので、番号ではなくタグで取ります。体力を読むだけなら[healthful](../healthful/README.md)の`GetHealth()`の方が短く書けます。

NPC用のテンプレートではないentityに自分で付けても効かない、という既知の制限があります（v44.00）。自作の的や敵には[health_pool_entry](../../UnrealEngine/health_pool_entry/README.md)を使ってください。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# The Fortnite Health health pool; identity is fixed to fort_health_tag.
fort_health<native><public> := class<concrete><final>(health_pool_entry):
    Tag<override>:health_pool_tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Tag` | `health_pool_tag` | `fort_health_tag`に固定です。 |
