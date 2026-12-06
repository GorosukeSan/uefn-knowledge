# skilled_interaction_device.RemoveFromQueue

> 要約: 指定した `Agents` をキューから取り除き、取り除いた数を返す。`AllEntries` で、そのエージェントの全エントリを削除するかどうかを選ぶ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Remove `agent`(s) from the queue, has the option to remove all entries that exist for that agent or not
# This does not end the interaction for any agents.
# Returns the number of agents that were removed.
RemoveFromQueue<public>(Agents:[]agent, AllEntries:logic):int = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- インタラクションは終了しない。
