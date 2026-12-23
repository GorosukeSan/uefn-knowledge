# GameplayCameras: データ駆動のカメラ（リグ・ノード・トランジション）（UE6）

> 要約: コンポーネントを置いたのにカメラが切り替わらない、毎回カットになる、という場合の原因と、三人称カメラの組み方を紹介します。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

## 何をするものか

カメラアセット → ディレクター → リグ → ノードの順に組むカメラシステムです。

| 概念 | 役割 |
|---|---|
| カメラアセット | ディレクターと共通のトランジションを持つ |
| ディレクター | 毎フレーム、どのリグを有効にするかを決める |
| カメラリグ | ノードの木。位置・向き・レンズを作る |
| ノード | Boom Arm、衝突で寄せる、レンズ、フレーミング、揺れなど |
| トランジション | リグの切り替え方（ブレンドの種類と条件） |

プラグインはExperimentalですが、既定で有効です。

## 使い方

### ゲームへの組み込み

組み込み方は2通りあります。

- ポーンに`GameplayCameraComponent`を付けてカメラアセットを指定し、`ActivateCameraForPlayerIndex(0)`を呼びます
- PlayerControllerの`PlayerCameraManagerClass`を`GameplayCamerasPlayerCameraManager`にして、ポーンをビューターゲットにします

1つ目の場合、コンポーネントはBeginPlayで動き始めますが、呼び出すまではビューターゲットになりません。置いただけで映らないときは、ここを確かめてください。

`SetViewTargetWithBlend`はそのまま使えて、ブレンドの進み方も標準と同じでした。

### 三人称のブームカメラ

1. カメラリグの根にSequenceノードを置き、次の順で子を並べます。
   1. Attach To Player Pawn
   2. Offset（支点の高さ）
   3. Boom Arm（`BoomOffset`は回転の後にかかる。Xが負で後ろ、Yで肩越し）
   4. Collision Push（`SafePosition=Pivot`。Boom Armより後）
   5. Field Of View
2. カメラアセットのディレクターをSingleにして、このリグを指定します。

この組み方は、まだ試して確認できていません。Boom Armは`InputSlot`が空だと、コントローラーの視点回転を使います。支点はアクター位置で、アクターのyawは使いません。

### 主なディレクター

| ディレクター | 使いどころ |
|---|---|
| Single | 常に同じリグ |
| Blueprint | BPの処理で毎フレーム`ActivateCameraRig`を呼ぶ |
| StateTree | 状態ごとに「Activate Camera Rig」タスク |
| Priority Queue | 優先度の高い子ディレクター |

ディレクターが無いアセットは、PIEの自動ビルドでエラーになります。

### トランジションとブレンド

トランジションは、前のリグのExit、次のリグのEnter（それぞれアセット側のものも含む）の順に調べます。最初に条件が通ったものが使われます。条件は、前後のリグかGameplay Tagで書きます。

ブレンドは、Linear、Smooth、Easing、LocationRotation（位置と回転を別のカーブ）、Orbit、Pop（カット）から選べます。

### レイヤーと揺れ

評価はBase → Main → Global → Visualの順に重なります。常駐させたい加算の処理は、Base / Global / Visualに入れてください。

カメラシェイクはVisualレイヤーで動くので、照準の計算に影響しません。`StartCameraShakeAsset`で呼びます。

### 主な既定値

| ノード | 既定 |
|---|---|
| Field Of View | 90度（水平） |
| Collision Pushの球半径 | 10 cm |
| Lensの`EnablePhysicalCamera` | false |
| 減衰の係数 | 0は無効（即追従） |

FOVを指定しないリグの水平FOVは、約39度です（焦点距離35 mm）。思ったより寄って見える場合は、ここを疑ってみてください。

## 仕組み

新しいリグはMainレイヤーのブレンドスタックに積まれ、100%になると下のリグが外れます。

絞り・ISO・シャッターなどは、物理カメラが有効なときだけポストプロセスに写ります。ただし、手で上書き設定した項目を、カメラ側の値が書き換えることはありません。

VerseやScene Graphとの連携は、このプラグインにはありません（2026-11のmain時点）。

## 落とし穴

トランジションが無いと、リグの切り替えは毎回カットになります。

Lens Parametersは、`EnablePhysicalCamera`をtrueにしないと、絞りやISOが見た目に効きません。Collision Pushは支点が必要なので、Boom Armより後に置いてあげます。非同期の衝突判定は、1フレーム遅れます。

PythonやMCPでは、リグの子ノードやトランジションを組めません。`RootNode`だけは別の関数で1個入れられます。ルートノードの無いリグは、結果を何も書きません。

Experimentalなので、版ごとにデータ形式が変わってきました。5.7では、パラメータの上書きがPropertyBag方式になっています。

## 確認したこと
- エディタで確認: プラグインが既定で有効なこと、呼び出すまでビューターゲットにならないこと、`SetViewTargetWithBlend`の動き。
- エディタで確認: Boom Armの`InputSlot`が空のときの回転、ディレクターが無いアセットのエラー、レイヤーの重なり。
- エディタで確認: Field Of Viewの90度と、指定しないリグの約39度、`RootNode`の扱い、ルートノードの無いリグ。
- 未検証: 三人称のブームカメラの組み方。

## 関連

- [EnhancedInput](EnhancedInput.md)
- [StateTree](StateTree.md)
- [Sequencer_MovieRender](Sequencer_MovieRender.md)
