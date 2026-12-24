# device_ai_interaction_result
> 要約: ガードや動物を出すデバイスのイベントで届く、「誰が、誰に」の組です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
`guard_spawner_device`の`EliminatedEvent`や`DamagedEvent`、動物のスポナーの`TamedEvent`などで届きます。普通のデバイスのイベントが`agent`を1つだけ渡すのに対し、NPCと相手の両方が要る場面なので2つ入っています。

どちらが`Source`でどちらが`Target`かは、イベントごとに違います。名前だけで決めず、[guard_spawner_device](../guard_spawner_device/README.md)などのイベントの説明で確かめてください。

どちらも`?agent`です。プレイヤー以外の原因で倒れたときなど、相手がいない場合に備えて`if (Player := player[Result.Source?])`の形で受けます。

## 宣言
```verse
# Payload of `device_event_ai_interaction`.
device_ai_interaction_result<native><public> := struct<epic_internal>:
    # Optional agent that triggered the interaction
    Source<native><public>:?agent

    # Optional agent targeted by `Source`.
    Target<native><public>:?agent
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Source` | `?agent` | 行動を起こした側。いなければ`false`。 |
| `Target` | `?agent` | `Source`の相手。いなければ`false`。 |
