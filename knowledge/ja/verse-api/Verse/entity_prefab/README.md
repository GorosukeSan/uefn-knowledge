# entity_prefab

> 要約: エディタで作ったプレハブを指す型です。自動で作られるコードのための物で、自分のコードには書きません。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使い方
プレハブをVerseから出したいときは、プレハブと同じ名前のクラスを使います。エディタで`crate`というプレハブを作ると、プロジェクトの`Assets.digest.verse`に`crate`というクラスができ、`crate{}`で作って`AddEntities`で置けます。

作ったあとの扱いは、ほかの[entity](../entity/README.md)と同じです。

## 宣言
```verse
@predicts_compatible
# Reference type to editor defined prefab. Only generated digest code should reference this type.
entity_prefab<native><public> := class<computes><epic_internal>:
```

## 関連
- [entity.AddEntities](../entity/AddEntities.md)
