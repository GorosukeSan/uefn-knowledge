# AI.GetNPCBehavior

> 要約: `InAgent` の `npc_behavior` を返す。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# Returns the `npc_behavior` for `InAgent`.
(InAgent:agent).GetNPCBehavior<native><public>()<transacts><decides>:npc_behavior
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `agent` の値に対して `X.GetNPCBehavior(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AI スポナー（既定の設定）の NPC・プレイヤーで GetNPCBehavior[]` → どちらも失敗。この NPC には npc_actions_component・guard_actions_component・guard_awareness_component が無く、旧 API の GetNavigatable・GetFocusInterface・GetPlayAnimationController は成功、GetFortLeashable は失敗

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# agent から npc_behavior を取る。NPC でなければ失敗する。
getnpcbehavior_example := class(creative_device):
    @editable
    Spawner:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Guard := Spawner.SpawnedEvent.Await()
        if (Behavior := Guard.GetNPCBehavior[]):
            Print("NPC の振る舞いが取れた")
        else:
            Print("NPC ではない")
```
