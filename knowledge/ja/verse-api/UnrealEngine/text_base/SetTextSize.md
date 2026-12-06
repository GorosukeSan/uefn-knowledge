# text_base.SetTextSize

> 要約: 文字の大きさを設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the size of the displayed text.
SetTextSize<native><public>(InSize:float):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `画面に足さずに -5 / 0、画面上で 48 を設定して読む` → `offScreen(-5)=-5.000000 offScreen(0)=0.000000 onScreen(48)=48.000000`
- 片側だけ確認（v44.00 実機）: `別の作り方と別の状態: DefaultTextSize を -5 で初期化して読む。画面に足した後で -5 と 100000 を SetTextSize` → `archetype DefaultTextSize -5=-5.000000 | on screen -5=-5.000000 | on screen 100000=100000.015625`
- 片側だけ確認（v44.00 実機）: `別の入力（画面に足さない）: -1000000、Inf、NaN を SetTextSize して読む` → `-1e6=-1000000.000000 | Inf=Inf | NaN=NaN`

## 注意点
- 負の値（-5）や 0 もそのまま設定される。
