# skilled_interaction_device.EndInteraction

> 要約: 指定した `agent` の進行中のインタラクションをキャンセルする。`[]agent` を取るオーバーロードもある。失敗することがある（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Cancels the interaction, if in progress, for the provided `agent`.
# Does not clear the queue of any agent awaiting interaction
EndInteraction<public>(Agent:agent)<transacts><decides>:void = external {}

# Cancels the interaction, if in progress, for the provided `agent`(s).
# Does not clear the queue of any agent awaiting interaction
EndInteraction<public>(Agents:[]agent)<transacts><decides>:void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 注意点
- インタラクション待ちのキューは消去されない。
