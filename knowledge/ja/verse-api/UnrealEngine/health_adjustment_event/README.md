# health_adjustment_event
> 要約: [damage_event](../damage_event/README.md)と[healing_event](../healing_event/README.md)に共通の中身です。作るときに使うのは、この2つの方です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 使いどころ
送る前に`Context`（誰が）と`Entries`（どれだけ）を入れ、送った後に`Result`を読みます。`Modifiers`は、「この攻撃だけ会心で2倍」のように、**その1回だけ**に掛ける倍率です。いつも効く防御力などは、受ける側の[health_component](../health_component/README.md)に付けます。

この型名を直接書くのは、`OnReceive`でダメージも回復もまとめて受けたいときくらいです。`health_adjustment_event[SceneEvent]`とキャストすれば両方に当てはまり、`damage_event[SceneEvent]`ならダメージだけになります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Adjustments are scene events: senders build them and deliver with entity.SendUp;
# receivers (health_component) process them in OnReceive.
# Modifiers is the event LAYER stack, supplied by the sender (gather from participants
# however your game sees fit) before the event is sent.
health_adjustment_event<native><public> := class<abstract><epic_internal>(scene_event):
    Context<native><public>:health_adjustment_context = external {}

    Entries<native><public>:[]health_adjustment_entry = external {}

    var Modifiers<public>:health_adjustment_modifier_stack = external {}

    var Result<native><public>:?health_adjustment_result = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Context` | `health_adjustment_context` | 誰によるものか。 |
| `Entries` | `[]health_adjustment_entry` | 変える量の一覧。 |
| `Modifiers` | `health_adjustment_modifier_stack` | この1回だけに掛ける倍率。送る前に入れる。 |
| `Result` | `?health_adjustment_result` | 効いた結果。処理されるまで`false`。 |
