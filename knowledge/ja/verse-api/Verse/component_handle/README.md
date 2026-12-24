# component_handle

> 要約: 型`t`のcomponentを指す参照。中身は`GetComponent[]`で取り出す。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
感覚のイベントの`Emitter`や`Detector`、当たり判定の結果の`TargetMeshHandle`などが、この型かその派生です。どのcomponentが関わったのかまで知りたいときに使います。

相手のentityだけ分かればよい場合は、継承している`GetEntity[]`で足ります。component自体の値を読んだり変えたりするときに、`GetComponent[]`を呼びます。

## 動きと注意点
`GetComponent[]`は失敗する可能性があります。v43.12では、相手がメッシュではないcomponentだったときの`TargetMeshHandle`で失敗しました。このときも`GetEntity[]`は成功しているので、entityで処理を続けられます。

自分で作ることと継承はできません。感覚のAPIでは、handleのまま渡すのが基本です。`GetCurrentSightData`の引数のように、componentではなくhandleを受け取る関数があります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Refers to a component of type `t` without granting access to it.
component_handle<public>(t:subtype(component)) := class<computes><epic_internal>(entity_handle):
    (/Verse.org/SceneGraph/component_handle:)SceneGraph_component_handle_Variance<private>():tuple(t, t) = external {}

    # Returns the component this handle refers to. Fails if it is unset or not accessible.
    GetComponent<public>()<decides><reads>:t = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | 説明 |
| --- | --- |
| [GetComponent](GetComponent.md) | 指しているcomponentを返す。取り出せなければ失敗する。 |
| [GetEntity](../entity_handle/GetEntity.md) | 継承した関数。componentが付いているentityを返す。 |

## 関連
- [entity_handle](../entity_handle/README.md)
- [mesh_part_handle](../mesh_part_handle/README.md)
