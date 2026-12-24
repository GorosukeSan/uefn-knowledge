# SceneGraph（モジュール直下の関数・値）

> 要約: `entity`と`component`を中心にした、Scene Graphの型と関数のモジュールです。型はそれぞれのページにあり、ここではモジュール直下の4つの関数をまとめます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## カメラの設定を写して、一部だけ変える
カメラの設定はあとから書き換えられないので、変えたい項目だけを書いて、残りを元から写した新しい物を作ります。そのための関数が`CloneCameraState`、`CloneCameraBody`、`CloneCameraLens`です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }

# 焦点距離だけを 85 mm にした、望遠のレンズ
MakeTelephoto<constructor>(Source:camera_lens)<computes> := camera_lens:
    FocalLengthMillimeters := 85.0
    CloneCameraLens<constructor>(Source)
```

先に書いた項目が優先され、書かなかった項目は元の値になります（v43.00）。出番は、自分で[camera_modifier](../camera_modifier/README.md)を作るときです。

## entityから参照を作る
`MakeEntityHandle`は、`entity`を[entity_handle](../entity_handle/README.md)に変えます。参照を受け取る関数に、自分の持っている`entity`を渡したいときに使います。`@experimental`なので、公開する島では使えません。

## 関数
| 関数 | 説明 |
| --- | --- |
| `CloneCameraState` | カメラの状態を写す |
| `CloneCameraBody` | カメラ本体の設定を写す |
| `CloneCameraLens` | レンズの設定を写す。おかしな値も直さずにそのまま写す（v44.00） |
| `MakeEntityHandle` | `entity`を指す参照を作る |

## 関連
- [entity](../entity/README.md)
- [component](../component/README.md)
- [camera_state](../camera_state/README.md)
