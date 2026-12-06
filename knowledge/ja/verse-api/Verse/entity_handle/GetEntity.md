# entity_handle.GetEntity

> 要約: handle が指す entity を返す。値が入っていない handle では失敗する。v43.12 の実機では、相手をシーンから外した後でも成功した（「アクセスできなければ失敗」の判定はまだ実装されていない）。
> 対象: UEFN v44.00 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/entity_handle`

## 宣言
```verse
# /Verse.org/SceneGraph/entity_handle
GetEntity<public>()<decides><reads>:entity = external {}
```

## 引数・戻り値
- 引数なし。
- 戻り値: `entity`。

## 失敗・効果
- `<decides>`: `if` などの失敗コンテキストで `H.GetEntity[]` と呼ぶ。
- `<reads>`: `<computes>` の関数からは呼べない（確認済み（v43.12 実機）、エラー 3512）。`<transacts>` からは呼べる。
- 失敗するとき（実機で見たもの）: v43.12 では見ていない。Source / Target のどちら側でも、体積クエリの Source 側でも何かしらの entity が返った。

## 実機での挙動（v43.12）
| 場合 | 状況 | 返った entity |
|---|---|---|
| - | entity 同士の Overlap / Sweep の `SourceMeshHandle` | クエリを呼んだ entity |
| — | 同 `TargetMeshHandle` | 当たった相手の entity |
| — | 体積（`collision_sphere`）を渡した Overlap の `SourceMeshHandle` | **simulation entity**（呼んだ entity が A でも B でも simulation entity でも同じ） |
| 点 | 点（`collision_point`）の Sweep の `SourceMeshHandle` | 呼んだ entity ではない何か（simulation entity かは未検証） |
| 親から | 親 P（メッシュ付き）から Sweep して子 Q に当たった | Source = P、Target = Q |
| 外した後 | 相手をシーンから外した後の `TargetMeshHandle` | 外した entity がそのまま返る（同じフレームでも 0.5 秒後でも） |
| キャラクター | キャラクターに当たった `TargetMeshHandle` | キャラクターの entity（`fort_character.GetEntity[]` と同じ） |

## 注意点
- 外した相手でも返るので、使う前に `E.IsInScene[]` などで確かめる。
- 体積クエリの Source 側は simulation entity になる。「自分」として扱わない。

## 例
```verse
for (Hit : Self.Entity.FindSweepHits(Displacement)):
    if (Other := Hit.TargetMeshHandle.GetEntity[], Other.IsInScene[]):
        HandleHit(Other)
```
