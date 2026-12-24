# fort_shield

> 要約: Fortniteのキャラクターの「シールド」にあたるプールです。体力より先に減ります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/FortHealthPipeline`

## 使いどころ
[health_component](../../UnrealEngine/health_component/README.md)から`GetHealthPool[fort_shield_tag]`で取り出します。参加した直後のプレイヤーでは、今の値が0、上限が100でした（v44.00）。

シールドにだけ効く軽減を付けたいときは、このプールの`DamageModifiers`に足します。値を読んだり決めたりするだけなら、[shieldable](../shieldable/README.md)の`GetShield()`と`SetShield()`で足ります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# The Fortnite Shield health pool; identity is fixed to fort_shield_tag.
fort_shield<native><public> := class<concrete><final>(health_pool_entry):
    Tag<override>:health_pool_tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Tag` | `health_pool_tag` | `fort_shield_tag`に固定です。 |
