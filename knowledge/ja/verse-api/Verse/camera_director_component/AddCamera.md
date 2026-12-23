# camera_director_component.AddCamera

> 要約: director にカメラを優先度付きで加え、外すための cancelable を返す。entity に付いていない・シーンにない・自分を入れ子にする場合は失敗。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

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

## 挙動のまとめ
- シーンにあるカメラは成功、entity に付けていないカメラ・director 自身は失敗（確認済み（v44.00 実機））。
- 優先度は `rational`: 0・-5・1/2・1000000 のどれでも成功した（片側だけ確認（v44.00 実機））。int を渡すと rational として扱われる。
- director D2 を D に入れるのは成功、続けて D を D2 に入れる（再帰になる）のは失敗、D2 にカメラを入れるのは成功（確認済み（v44.00 実機）・digest の失敗条件と一致）。
- プレイヤーのディレクターに perspective を優先度 100 で入れると成功し、0.5 秒後の `fort_character.GetViewLocation()` が変わった（片側だけ確認（v44.00 実機））。Scene Graph のカメラは Verse から見える視点の位置にも反映される。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シーンにあるカメラ / entity に付けていないカメラ / director 自身 / 2 台を別の優先度で` → `inScene=ok notAdded=fail self=fail twoCameras=ok`
- 片側だけ確認（v44.00 実機）: `優先度 0 / -5 / 1/2 / 1000000 で AddCamera` → `priority0=ok negative=ok half=ok big=ok`
- 片側だけ確認（v44.00 実機）: `同じカメラを 2 回 AddCamera（別の優先度）→ 両方 Cancel（片方は 2 回）→ もう一度` → `sameCameraTwice=ok reAddAfterCancel=ok`
- 片側だけ確認（v44.00 実機）: `director を別の director に入れる → 逆向きに入れる（再帰） → 内側の director にカメラを入れる` → `nestDirector=ok reverseNest=fail cameraIntoInner=ok`
- 片側だけ確認（v44.00 実機）: `カメラの entity を RemoveFromParent した後に AddCamera` → `afterRemoveFromScene=fail`
- 片側だけ確認（v44.00 実機）: `プレイヤーのディレクター（player の子孫）の数と、perspective を 0.5 秒 AddCamera したときの GetViewLocation の変化` → `playerDirectors=1 add=ok viewMoved=t onPlayer=t`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

AddWithPriority(Director:camera_director_component, Camera:camera_component)<transacts>:?cancelable =
    # 優先度が高いカメラが有効になる。entity に付いていないカメラなどは失敗する
    if (Handle := Director.AddCamera[Camera, 1]):
        option{Handle}
    else:
        false
```
