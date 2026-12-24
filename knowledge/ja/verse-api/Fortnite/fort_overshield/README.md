# fort_overshield

> 要約: シールドのさらに外側にある「オーバーシールド」のプールです。攻撃を受けると最初に減ります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/FortHealthPipeline`

## 使いどころ
[health_component](../../UnrealEngine/health_component/README.md)から`GetHealthPool[fort_overshield_tag]`で取り出します。プレイヤーは最初から持っていますが、上限が0なので、そのままでは働きません（v44.00）。

[shieldable](../shieldable/README.md)の`GetShield()`で分かるのはシールドだけなので、オーバーシールドを見たいときはこのプールの`CurrentValue`を読みます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# The Fortnite Overshield health pool; identity is fixed to fort_overshield_tag.
fort_overshield<native><public> := class<concrete><final>(health_pool_entry):
    Tag<override>:health_pool_tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Tag` | `health_pool_tag` | `fort_overshield_tag`に固定です。 |
