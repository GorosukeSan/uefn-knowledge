# camera_modifier.Evaluate

> 要約: 入力の camera_state を受け取り、変えた camera_state を返す（上書き用。基底はそのまま返す）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
Evaluate<override><native_callable>(InValue:camera_state)<reads>:camera_state = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `基底の camera_modifier{} と、Up+100 する派生で Evaluate（入力 Up=1）` → `base=(L=0.000000,U=1.000000,F=0.000000) shift=(L=0.000000,U=101.000000,F=0.000000)`
