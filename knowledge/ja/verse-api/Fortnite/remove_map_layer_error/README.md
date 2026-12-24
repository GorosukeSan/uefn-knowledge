# remove_map_layer_error

> 要約: `RemoveMapLayer`で外そうとした地図が、登録されていなかったときに返るエラーです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 使い方
`RemoveMapLayer`は`result(void, remove_map_layer_error)`を返します。一度も登録していない`map_layer`を渡したときと、もう外した`map_layer`をもう一度外そうとしたときに、このエラーになります。

どちらの場合も地図は登録されていないので、片付けの処理ならエラーを無視しても困りません。

```verse
# component の OnEndSimulation の中。ActiveLayer は、登録に成功した地図を入れた ?map_layer
if (Layer := ActiveLayer?):
    Entity.RemoveMapLayer(Layer)
set ActiveLayer = false
```

登録した地図はラウンドの終わりに全部捨てられます。前のラウンドの`map_layer`を次のラウンドで外そうとしていないかも、エラーが出たときに見る所です。

登録から片付けまでの全体は、[map_layer](../map_layer/README.md)のサンプルにあります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Error returned when a layer cannot be removed.
remove_map_layer_error<public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 関連
- [add_map_layer_error](../add_map_layer_error/README.md)
- [Map（登録の関数）](../Map/README.md)
