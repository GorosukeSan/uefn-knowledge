# add_map_layer_error

> 要約: `AddMapLayer`で地図を登録できなかったときに返るエラーです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 使い方
[map_layer](../map_layer/README.md)を登録する`AddMapLayer`は、`result(void, add_map_layer_error)`を返します。失敗しても処理は止まらず、地図が変わらないだけなので、結果を調べておかないと原因に気づけません。

```verse
# component の中。Layer は作っておいた map_layer
Added := Entity.AddMapLayer(Layer)
if (Added.GetError[]):
    Print("地図を登録できなかった")
```

このエラーが返るのは、次のどちらかです。

- `AddMapLayer`を呼んだentityが、まだワールドに入っていない
- 同じ`map_layer`を、すでに登録している

エラーの型は中身を持たないので、どちらが理由かは値からは分かりません。登録した`map_layer`を変数に持ち、外すまで登録し直さない作りにしておけば、疑うのはentityの方だけになります。一時的に見せたくないだけなら、外して登録し直すより`Disable`と`Enable`で切り替える方が簡単です。

登録から片付けまでの全体は、[map_layer](../map_layer/README.md)のサンプルにあります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Error returned when a layer cannot be added.
add_map_layer_error<public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 関連
- [remove_map_layer_error](../remove_map_layer_error/README.md)
- [Map（登録の関数）](../Map/README.md)
