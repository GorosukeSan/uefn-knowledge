# component_handle

> 要約: 「どの`component`か」を指す参照です。`GetComponent[]`で、指している`component`を取り出します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
視覚や聴覚のイベントの`Emitter`と`Detector`、当たり判定の結果の`TargetMeshHandle`などとして届きます。だれなのかが分かればよいだけなら、`GetEntity[]`で足ります。`component`の値を読んだり変えたりしたいときに、`GetComponent[]`を呼びます。

## 使い方
次の例は、参照が指している明かりを消します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

TurnOff(Handle:component_handle(light_component)):void =
    if:
        Light := Handle.GetComponent[]
        Light.IsInScene[]
    then:
        Light.Disable()
```

どの種類の`component`を指すかは、型の引数で決まります。`component_handle(light_component)`なら、取り出した物は、そのまま明かりとして使えます。

## 動きと注意点
- `GetComponent[]`は失敗することがあります。当たった相手がメッシュを持っていなかったときがそうです。このときも`GetEntity[]`は成功するので、`entity`のほうで処理を続けられます（v43.12）。
- 自分で作ることと、継承することはできません。
- 関数の中には、`component`ではなくこの参照を受け取る物があります。その場合は取り出さずに、届いた参照をそのまま渡します。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Refers to a component of type `t` without granting access to it.
component_handle<public>(t:subtype(component)) := class<computes><epic_internal>(entity_handle):
    (/Verse.org/SceneGraph/component_handle:)SceneGraph_component_handle_Variance<private>():tuple(t, t) = external {}

    # Returns the component this handle refers to. Fails if it is unset or not accessible.
    GetComponent<public>()<decides><reads>:t = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| [GetComponent](GetComponent.md) | 指している`component`を返す。取り出せなければ失敗する |
| [GetEntity](../entity_handle/GetEntity.md) | その`component`が付いている`entity`を返す |

## 関連
- [entity_handle](../entity_handle/README.md)
- [mesh_part_handle](../mesh_part_handle/README.md)
