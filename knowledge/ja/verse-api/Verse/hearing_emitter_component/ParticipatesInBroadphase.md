# hearing_emitter_component.ParticipatesInBroadphase

> 要約: emitterを、重なりの検索の対象に入れるかどうかを返す、v43.12までの関数。
> 対象: UEFN v43.12 ／ モジュール: `/Verse.org/Perception`

v44.00のdigestから無くなりました。代わりの関数はありません。

## 使っていた場合の直し方
派生クラスの中からだけ呼べる関数で、v43.12では`true`を返しました。

falseを返すようにオーバーライドして、鳴り続ける音を見つからなくしていた場合は、`PassiveEmissionEnabled`をfalseにする方法へ替えてください。1回だけの音の`Emit`は、falseのままでも届きます。

オーバーライドが残っていると、親の関数が見つからないというエラーになります。その行は消して大丈夫です。

## 宣言（v43.12まで）
```verse
ParticipatesInBroadphase<protected>()<transacts>:logic = external {}
```

## 関連
- [hearing_emitter_component](README.md)
