# damage_event
> 要約: [health_component](../health_component/README.md)を持つentityにダメージを与えるための`scene_event`です。相手の`SendUp`で送ります。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 使い方
（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }

# Attacker が Target に Amount のダメージを与える。効いた結果を返す
Attack(Target:entity, Attacker:entity, Amount:float):?health_adjustment_result =
    Event := damage_event:
        Context := health_adjustment_context{Instigator := option{Attacker}}
        Entries := array{health_adjustment_entry{HealthDelta := Amount}}
    Target.SendUp(Event)
    Event.Result
```

`HealthDelta`には、減らす量を正の数で入れます。負の数にすると回復になるので、回復は[healing_event](../healing_event/README.md)と書き分ける方が読みやすくなります。

返した`Event.Result`が、実際に効いた量です。相手に`health_component`が無ければ`false`のままです。

## 動きと注意点
### SendUpの戻り値で判断しない
`SendUp`が返す`logic`は「誰かが処理したか」です。自作のentityでは合っていましたが、プレイヤーのキャラクターでは、体力が減っても`false`でした。プレイヤーは`GetHealth()`を前後で比べます（[体力の扱い](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)）。

### 当たった子から親へ届く
イベントは親へ向かって上がり、最初の`health_component`で止まります。頭や腕の当たり判定を子のentityに分けておき、そこへ送れば、体の体力が減ります。頭だけ2倍にするなら、送る側で当たった部位を見て`HealthDelta`を変えます。

### 1回で複数の種類を送る
`Entries`は配列なので、「斬撃30と炎10」を1つのイベントで送れます。`Categories`のタグで種類を分けておくと、受ける側の軽減が種類ごとに働きます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A health adjustment delivered as damage; cast to distinguish in OnReceive.
damage_event<native><public> := class(health_adjustment_event):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 関連
- [healing_event](../healing_event/README.md)
- [health_adjustment_event（中のフィールド）](../health_adjustment_event/README.md)
