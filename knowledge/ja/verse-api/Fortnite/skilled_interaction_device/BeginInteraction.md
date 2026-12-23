# skilled_interaction_device.BeginInteraction

> 要約: 指定した `agent` のインタラクションを開始する。キューを使っていない場合、そのエージェントの進行中の他のインタラクションはキャンセルされる。`[]agent` を取るオーバーロードもある。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Begins the interaction for the provided `agent`.
# Will cancel any other interactions already in progress for the `agent` if a queue is not being utilized.
# If a queue is being utilized and duplicate player entries are not allowed then any duplicate player entries in the queue will not be added.
# If the number of agents requesting interact fits into the current interaction configuration, then those agents will begin
# interact immediately and skip the queue entirely.
BeginInteraction<public>(Agent:agent)<transacts><decides>:void = external {}

# Begins the interaction for the provided `agent`(s).
# Will cancel any other interactions already in progress for the `agent` if a queue is not being utilized.
# If a queue is being utilized and duplicate player entries are not allowed then any duplicate player entries in the queue will not be added.
# If the number of agents requesting interact fits into the current interaction configuration, then those agents will begin
# interact immediately and skip the queue entirely.
BeginInteraction<public>(Agents:[]agent)<transacts><decides>:void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- キューを使い重複を許可しない設定では、重複するエントリはキューに追加されない。要求した人数が現在の設定に収まる場合は、キューを飛ばして即座に開始する。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

begininteraction_example := class(creative_device):
    @editable
    Device:skilled_interaction_device = skilled_interaction_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Device.BeginInteraction[Agent]):
            Print("インタラクションを開始した")
```
