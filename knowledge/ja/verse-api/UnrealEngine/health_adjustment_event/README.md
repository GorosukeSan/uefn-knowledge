# health_adjustment_event

> 要約: 体力調整を表す抽象の `scene_event`。送信側が作って `entity.SendUp` で届け、受信側が処理する。`Context`・`Entries`・`Modifiers`・`Result` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/HealthPipeline`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Context` | `Context<native><public>:health_adjustment_context = external {}` |  |
| `Entries` | `Entries<native><public>:[]health_adjustment_entry = external {}` |  |
| `Modifiers` | `var Modifiers<public>:health_adjustment_modifier_stack = external {}` |  |
| `Result` | `var Result<native><public>:?health_adjustment_result = external {}` |  |

## 注意点
- 実験的（`@experimental`）な機能。`<epic_internal>` のためユーザーコードからは直接使えない。
