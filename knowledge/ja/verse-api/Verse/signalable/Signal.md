# signalable.Signal

> 要約: Await 中のタスクを再開し、Subscribe された関数をその場で呼ぶ。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Concurrently resumes the tasks waiting for this event in `awaitable.Await` and synchronously invokes any callbacks added to this event by `subscribable.Subscribe`.
Signal<native_callable><public>(Val:payload):void
```

## 性質（宣言から）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `signalable(int) として Signal(3)（Await と Subscribe の両方が受けるか）` → `await=3 subscribed count=0 sum=0`（予想 `await=3 subscribed count=1 sum=3` と違う）
- 片側だけ確認（v44.00 実機）: `spawn した Await と Subscribe の両方がある event に、取り消されない場所から Signal(3) → すぐ読む / 1 フレーム後に読む` → `sameTick count=1 | nextTick count=1 sum=3003` — Await 側は Sum に 1000 倍を足す
- 片側だけ確認（v44.00 実機）: `B23-020 と同じ race（Await の枝が勝つ / Signal した枝は取り消される）→ race の直後と 0.2 秒後に読む` → `afterRace count=0 | later count=1 sum=3 raceResult=3`
- 片側だけ確認（v44.00 実機）: `race の Signal した枝が勝つ（Await の枝より先に終わる）場合` → `count=1 sum=3`
- 片側だけ確認（v44.00 実機）: `event(int) を 2 つの Await と 1 つの Subscribe で待ち、Signal の数・購読の Cancel・proxy_listenable 経由の受信を数える` → `log=a1,b1,sub1,sub2 proxy=sub1,sub2,sub3`

## 注意点
- v44.00: Subscribe と Await の両方がある event に、`race` の枝の中から Signal し、その枝が（Await の枝の勝ちで）取り消されると、Subscribe の関数は race から戻った時点ではまだ呼ばれていない（少し後に 1 回呼ばれる）。v43.12 では戻った時点で呼ばれていた。取り消されない場所から Signal したときは直後に呼ばれる（片側だけ確認（v44.00 実機））。

## 例
```verse
using { /Verse.org/Simulation }

Fire(Source:signalable(int)):void =
    # Await 中のタスクと Subscribe 済みの関数に値 5 を渡す
    Source.Signal(5)
```
