# fort_item_pickup_interactable_component.OnInteractionSucceeded

> 要約: `Agent` による操作が成功したときに呼ばれる。サブクラスからのみ呼べる（`<protected>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
OnInteractionSucceeded<protected>(Agent:agent):void = external {}
```

## 性質（宣言から）
- `<protected>`: 派生クラスの中からだけ呼べる
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 挙動のまとめ
- Verse から `Succeed[P]` を呼んでも、プレイヤーがやり取りを始めていないので失敗し、item はどこにも入らなかった。Succeed は「やり取り中の agent」にしか効かない（digest）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `世界に置いた held item の pickup で Succeed[P]（拾った扱い）→ アイテムが入ったインベントリ` → `succeed=fail itemNowIn=none`

## 注意点
- `<protected>`。サブクラスからのみ呼べる
