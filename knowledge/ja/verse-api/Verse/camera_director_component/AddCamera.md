# camera_director_component.AddCamera

> 要約: director にカメラを優先度付きで加え、外すための cancelable を返す。entity に付いていない・シーンにない・自分を入れ子にする場合は失敗。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Add a camera to the director. The camera with the highest priority will be chosen to be the active camera.
# Fails if:
# * `Camera` is not added to an entity.
# * The entity `Camera` is attached to is not in the scene.
# * Adding `Camera` would (directly or indirectly) result in this `camera_director_component` being recursively added to itself.
# Since a `camera_director_component` is a `camera_component`, camera directors can be nested to support more complex scenarios.
AddCamera<native><public>(Camera:camera_component, Priority:rational)<transacts><decides>:cancelable
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シーンにあるカメラ / entity に付けていないカメラ / director 自身 / 2 台を別の優先度で` → `inScene=ok notAdded=fail self=fail twoCameras=ok`
