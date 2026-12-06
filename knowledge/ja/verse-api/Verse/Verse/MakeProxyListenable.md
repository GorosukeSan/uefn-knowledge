# Verse.MakeProxyListenable

> 要約: listenable を包んだ proxy_listenable を作る。元の event へは戻せず、Await と Subscribe だけを渡せる。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Construct a new proxy listenable object by wrapping another listenable.
MakeProxyListenable<native><public>(L:listenable(payload) where payload:type)<reads><converges>:proxy_listenable(payload)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<converges>`: 必ず終わる純粋な計算
- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `event(int) を MakeProxyListenable して Subscribe → 元の event で Signal 2 回` → `count=2 sum=7`
