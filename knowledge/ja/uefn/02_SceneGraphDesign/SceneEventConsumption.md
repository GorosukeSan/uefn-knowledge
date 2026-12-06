# scene_event の消費（OnReceive の戻り値）規約

> 要約: `OnReceive` で `true` を返すと、イベントは次の entity（SendDown なら子孫、SendUp なら祖先）へ進まなくなる。同じ entity の残りの component には届く。複数の entity に受け手がいるイベントは消費しない、という規約を全体で統一する。
> 対象: UEFN v43.00 ／ 確かさ: 確認済み（v43.00）

## 問題 / 背景
- `OnReceive(SceneEvent):logic` が `true` を返すと、その entity で伝播が止まり、子孫（SendDown）・祖先（SendUp）に届かない。
- **`true` を返しても、同じ entity の残りの component には届く。止まるのは次の entity（子 entity）から。** 同じ entity に A・B（どちらも `true` を返す）、子 entity に 1 つ置いて `SendDown` すると、A → B の順に両方へ届き、子 entity の component には届かなかった。`SendDown` の戻り値は true（確認済み（v43.00））。v43 digest の `OnReceive` のコメント（「次の entity への伝播を止める」）とも一致する。
  - 「同じ entity の HUD が表示されたりされなかったりした」という過去の報告は、HUD が子 entity にあった、または別の原因だったと考えられる。
- **同じ entity 上の component が呼ばれる順番は決まっていない**。消費する component があると、他の受け手が受け取れるかどうかが順序任せになる。
- 実例:
  - 機能 A の開始イベントを本体 component が消費していたため、同じ entity 上の HUD が表示されたりされなかったりした（原因は未確定。上の入れ子の箇条を参照）。
  - 強制テレポート通知を途中の component が消費し、子の HUD / カメラが後片付けされなかった（後から明示的な退出通知を送る補修が必要になった）。
  - 同じ親配下の Widget 2 つに「閉じる」イベントを SendDown したら、先に受けた方が消費してもう片方が閉じなかった（2 つが別々の子 entity にあると、こうなる）。
  - 参加通知が途中で消費されて届かないため、`PlayerAddedEvent` を直接購読する方針に変えた機能がある。

## 解決策

### 1. 既定は false（通過）
通常の反応 component はすべて `false` を返し、「並べた反応全員に届く」ようにする。

```verse
# 断片
OnReceive<override>(SceneEvent:scene_event):logic =
    if (Started := game_started_event[SceneEvent]):
        HandleStarted(Started)
    false   # 全体配信イベントは消費しない
```

### 2. 消費してよいのは「宛先が 1 つの個別操作」だけ
- 全員に配るイベント（参加/退出/リスポーン/強制移動/結果/開始/終了）は**消費禁止**。イベント型の定義にコメントで「消費しないこと」を書く。
- 入れ子構造で**上位に拾わせたくない**場合（子 Volume の入退場を、範囲全体を見ている親 component に拾わせたくない等）は、子側で明示的に `true` を返す。これは意図した例外としてコメントに残す。

### 2b. 型を確かめてから消費する
種類を見ずに `true` を返すと、自分が知らない種類のイベントまで飲み込む。`true` を返すのは、自分が宛先のイベント型にキャストできたときだけにする。

### 2c. 「誰も処理しなかった」を送り手が検知する
`SendDown` は `logic` を返し、誰かが消費すれば true だった（v43.00 で確認）。宛先が 1 つの個別操作は、受け手が消費する前提にして、false なら既定の処理に回せる。`SendUp` も digest（v44.00）の説明では同じく「誰かが消費したら true」を返す（digest の説明であり、実機では確かめていない）。
```verse
# 断片
Handled := Entity.SendDown(request_event{})
if (Handled?):
    OnHandledByDescendant()
else:
    HandleWithDefault()   # 子孫に処理する者がいなかった
```

### 3. 順序に依存する処理は専用イベントに分ける
「本体が準備したあとで HUD を出す」のように順序が必要なら、同じイベントを取り合わせず、本体が処理後に**別の専用イベント**（setup / cleanup 用）を SendDown する。

### 4. OnReceive では待たない
`OnReceive` は suspends ではない。条件チェックだけして `event.Signal()` し、待ちは `OnSimulate` 側で行う（[ComponentLifecycle](ComponentLifecycle.md)）。

## アンチパターン
- 「自分が処理したから」という理由で全体配信イベントに `true` を返す。
- イベントの型を確かめずに `true` を返す（知らない種類のイベントも飲み込む）。
- 同じ entity に複数の受け手を置き、component の評価順に期待する。
- 子 Volume が閉じている（無効）間にイベントを素通しして、親の範囲判定が誤反応する。

## 関連
- [SceneEventRouting](SceneEventRouting.md)
- [ComponentLifecycle](ComponentLifecycle.md)
- [EventOrderingAndCompletionContract](EventOrderingAndCompletionContract.md)
