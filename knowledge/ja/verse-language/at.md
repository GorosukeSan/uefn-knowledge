# at

> 要約: コードに`F at X`という書き方が出てきて、`F[X]`と何が違うのか分からない、という方向けのページです。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
F at 1          # F[1] と同じ
```

`at`は、失敗する可能性がある呼び出し`F[X]`を`F at X`と書くための語です。位置や座標を表す語ではありません。丸かっこの呼び出しにあたるのは[of](of.md)です。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

at_demo_device := class(creative_device):
    Positive(Value:int)<computes><decides>:int =
        Value > 0
        Value

    OnBegin<override>()<suspends>:void =
        # Positive[5] と同じ
        if (Result := Positive at 5):
            Print("ok {Result}")
```

Positive at 5は、`Positive[5]`と同じ意味です。失敗する可能性がある呼び出しなので、この例の`if`のような失敗コンテキストか、`<decides>`の関数の中で書きます。

`F at 1`のように呼べるのは`<decides>`の関数だけで、失敗しない関数に使うとV3511になります。`at := 1`という名前の定義は、型チェックを通ります。

型チェックで確かめたのは関数の呼び出しです。配列の`A at 0`もUEFNのビルドは通りますが、普段のコードは角かっこで書いておけば大丈夫です。

## 確認したこと
- ビルドで確認（v44.10）: 配列の`A at 0`がUEFNのビルドを通ること。

## 関連
[of](of.md) ／ [failure](failure.md) ／ [decides](decides.md)
