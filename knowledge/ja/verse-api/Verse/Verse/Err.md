# Verse.Err

> 要約: `Message` のエラーを出して Verse ランタイムを停止する。戻り値の型は `false`（値を返さない）なので、どの型を求められる位置にも置ける。失敗（`<decides>` の失敗）ではなく実行時エラーで、`if` の条件には置けない。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Halts the Verse runtime with error `Message`.
Err<native><public>(Message:string)<computes><predicts>:false
```

## 性質（宣言から）
- `<computes>`: 純粋な計算

## 実機での挙動
- v44.00: `Err` の次の行の `Print` も、予約した defer の中の `Print` も出なかった。直前の suspend より後の `Print`（`Err` の前の行を含む）は、出力に `(Rolling Back)` が付いた（実行中のトランザクションが巻き戻される）
- v44.10: spawn したタスクの中で `Err` を呼ぶと、呼び出し元と、同じデバイスから先に spawn した別のタスクも、defer を実行せずに止まった。別の component と別のデバイスのループは、エラーの窓を閉じるまで動いていた

## 例
```verse
# 到達しないはずの枝の印として使う
Pick(Kind:int)<computes>:string =
    if (Kind = 0) then "zero"
    else if (Kind = 1) then "one"
    else Err("unknown kind")
```
