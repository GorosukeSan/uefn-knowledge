# hearing_emitter_component.ParticipatesInBroadphase

> 要約: 広い範囲の当たり検出（broadphase）に参加するかを返す（派生から呼ぶ）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
ParticipatesInBroadphase<protected>()<transacts>:logic = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `派生クラスから ParticipatesInBroadphase()` → `broadphase=true`

## 仕様
- 実機（v43.12）: 派生クラスから `ParticipatesInBroadphase()` を呼ぶと `broadphase=true`。
