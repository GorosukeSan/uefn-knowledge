# scene_event

> 要約: SendUp / SendDown で entity の間に送る出来事の interface（自分でクラスを作って実装する）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# An event which can be sent through the scene graph.
scene_event<native><public> := interface:
```

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `親子それぞれに probe_component を付け、子から自作の scene_event を SendUp` → `sendUp ret=false parentReceived=1 childReceived=1`
