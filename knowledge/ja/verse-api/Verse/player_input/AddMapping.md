# player_input.AddMapping

> 要約: Enables InputMapping and the input_actions within it for evaluation. Each call is one hold on the mapping; it stays enabled until every hold is released. Canceling the returned cancelable releases this call's hold only. RemoveInputMapping does not release these holds.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Input`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# Enables InputMapping and the input_actions within it for evaluation. Each call is one hold on the mapping; it stays enabled until every hold is released. Canceling the returned cancelable releases this call's hold only. RemoveInputMapping does not release these holds.
AddMapping<public>(InputMapping:input_mapping)<transacts>:cancelable = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Space を 2 回押す。TraversalMapping を足す前 / 足した後 / 優先度の高い購読者が消費 / 全部 Cancel` → 足した後だけイベントが届いた。Cancel した後は Space を押しても JumpedEvent が 0 件になり、組み込みのジャンプも効かなくなった（その後 UE 版の AddInputMapping で戻った。原因は未確認）

## 仕様
- `@experimental`。公開する島では使えない。

## 例
```verse
using { /Verse.org/Input }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

Enable(Input:player_input, Mapping:input_mapping)<transacts>:cancelable =
    # 返る cancelable で、この呼び出しの分だけ外せる
    Input.AddMapping(Mapping)
```
