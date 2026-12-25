# 1 フレームの実行順・Tick のサブスクライブ・Mass とレプリケーション（UE6）

> 要約: UE6のScene Graphで毎フレーム処理を書きたい人向けです。`TickEvents`が1フレームのどこで走るのか、クライアントでサブスクライブしても何も起きない理由などをまとめています。
> 対象: UE6 開発版（main、2026-11）

Scene Graphの処理が1フレームのどこで走るかは、専用の層が決めています。ワールドに依存しない実行グラフと、それをエンジンのTickに結び付ける、ワールドごとのサブシステムです。

## 毎フレーム処理する

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

frame_timer_component<public> := class<final_super>(component):
    var Elapsed<private>:float = 0.0
    var Subscription<private>:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set Subscription = option{TickEvents.PrePhysics.Subscribe(OnPrePhysics)}

    OnEndSimulation<override>():void =
        if (Current := Subscription?):
            Current.Cancel()
        (super:)OnEndSimulation()

    OnPrePhysics(DeltaTime:float):void =
        set Elapsed += DeltaTime
```

物理の前のタイミングで毎フレーム経過時間を足して、終了時に解除するコンポーネントです。`TickEvents`をサブスクライブすると、引数に経過秒が渡ってきます。

この登録は、サブスクライブした時点のcontent scopeに結び付いていて、scopeが破棄されると自動で解除されます。

単に毎フレーム処理したいだけなら、`OnSimulate`の`loop`と`Sleep(0.0)`でもできます。`TickEvents`は、物理の前か後かを指定したいときに使いましょう。

注意したいのは、**クライアントでサブスクライブしても登録されない**ことです。サブスクライブそのものが予測実行の対象ではないためで、動くと思って`Subscribe`しても何も起きません。

## 1フレームの順序

```
PrePhysics      : Gameplay → transform の確定 → 確定値を読む処理（アクター連携など）
StartPhysics / DuringPhysics / EndPhysics
PostPhysics
フレーム末       : transform の再計算 → EndFrame
```

PrePhysicsでGameplayが走り、続いてtransformの計算、物理、PostPhysics、フレーム末と進みます。ユーザーに公開されているのは`PrePhysics`と`PostPhysics`です。

transformの計算は1フレームに2回あります。物理の前と、描画の前です。後のほうは、遅れて来るアニメーションの値を反映するためです。

また、同じフェーズの中での順番を指定する方法は、`TickEvents`の公開APIにはありません。順番が必要な処理は、1つの関数にまとめましょう。

## agentとplayer

`agent`は`entity`の派生で、`player`はさらにその派生です。プレイヤーが参加するとagentが作られて、simulation_entityに入ります。

## Massとの関係

ルートを除くエンティティは、シーンに入るときにMassエンティティを持ちます。子はまとめて作られます。ライフサイクルの通知の時点では、Massエンティティが構築済みとは限りません。

Scene GraphがMassを実際に使うのは、主に描画（メッシュ、ライト）とtransformの受け渡し、イージングのmodifierです。

## レプリケーション（Iris）

レプリケーションが有効になるのは、Standaloneでもリプレイ再生中でもないゲームです。エディタではPIEが当たります。

ネット対応コンポーネントがあると、レプリケーション用のコンポーネントが自動で付き、シミュレーションの開始でレプリケーションが始まります。transformはサーバーのフレーム番号と一緒に送られて、クライアントは予測と照合します。

ちなみに、コンソール変数などの内部設定に依存する挙動は、バージョンで変わる可能性があります。

## 関連

- [Component](Component.md)
- [ActorBridge](ActorBridge.md)
