# health_pool_tag
> 要約: 体力のプールに付ける名札です。種類ごとに派生クラスを1つ作ります。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 使いどころ
（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/HealthPipeline }

shield_tag := class(health_pool_tag){}
body_tag := class(health_pool_tag){}

# シールドの残りを返す。シールドのプールが無ければ失敗する
GetShieldValue(Health:health_component)<transacts><decides>:float =
    Health.GetHealthPool[shield_tag].CurrentValue
```

[health_pool_entry](../health_pool_entry/README.md)の`Tag`に入れておくと、`Health.GetHealthPool[shield_tag]`で目当てのプールを取り出せます。順番の番号で取ると、プールを足したときにずれるので、いつもタグで取ります。

プレイヤーのキャラクターには、`/Fortnite.com/FortHealthPipeline`の`fort_health_tag`などが付いています。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Pool identity: define one subclass per pool type and set an instance as the pool's Tag.
# Conditional matching and result entries reference pools by it.
health_pool_tag<native><public> := class(tag):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
