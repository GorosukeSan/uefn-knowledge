# timeline_reentrant_update_interrupt
> 要約: 要素の処理の中で、同じ[timeline](../timeline/README.md)の`Update`をもう一度呼んだときに、エンジンが返す理由です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Timeline`

## 使いどころ
内側の`Update`は最後まで動き、外側の`Update`がこの理由で止まります（v44.10）。「ここまで来たら最初に戻す」を点の中で直接書くと、この形になります。

自分で作って返すものではありません。`timeline_reentrant_update_interrupt[...]`でキャストできたら、要素の中から時刻を動かしているところを探してください。要素の側では行き先を変数に残すだけにして、次のフレームのループで動かすと避けられます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# Indicates that a timeline update was interrupted by a re-entrant update call.
timeline_reentrant_update_interrupt<native><public> := class(timeline_update_interrupt):
```

- `@available {MinUploadedAtFNVersion := 4410}`（v44.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関連
- [timeline](../timeline/README.md)
- [timeline_update_interrupt](../timeline_update_interrupt/README.md)
