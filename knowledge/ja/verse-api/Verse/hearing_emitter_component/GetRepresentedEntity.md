# hearing_emitter_component.GetRepresentedEntity

> 要約: このemitterの検知を、どのentityのものとして扱うかを返す。デフォルトは自分のentityで、派生クラスでオーバーライドできる。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
普段は自分で呼ぶことはありません。イベントの`DetectedEntity`に入る相手を変えたいときに、派生クラスでオーバーライドする関数です。

手に持った道具が出した音を、道具ではなく持ち主が出した音として扱いたい、という場面でオーバーライドします。受け取る側は`DetectedEntity`を見るだけなので、部品と本体を結び付ける処理が要らなくなります。

相手がいつも自分のentityでよければ、オーバーライドは要りません。

## 使い方
返すのは`entity_handle`です。entityを直接は返せないので、`MakeEntityHandle`で包みます。

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 検知を、Owner に入れた entity のものとして扱う emitter
owned_hearing_emitter<public> := class(hearing_emitter_component):

    var Owner:?entity = false

    GetRepresentedEntity<override>()<transacts>:entity_handle =
        if (Target := Owner?):
            MakeEntityHandle(Target)
        else:
            MakeEntityHandle(Entity)
```
（型チェック済み・v44.10）

反対に、戻り値からentityを取り出すときは`GetEntity[]`を使います。こちらは失敗する可能性があります。

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }

# 検知の持ち主を entity で受け取る。取り出せなければ失敗する
PerceivedOwner(Emitter:hearing_emitter_component)<transacts><decides>:entity =
    Emitter.GetRepresentedEntity().GetEntity[]
```
（型チェック済み・v44.10）

## 動きと注意点
v44.00でオーバーライドせずに呼ぶと、自分のentityを指すhandleが返りました。

v43.12までは、戻り値が`entity`でした。その頃のオーバーライドは、v44.00からは型が合わずエラーになります。戻り値の型を`entity_handle`に変えて、返す値を`MakeEntityHandle`で包んでください。

`MakeEntityHandle`もこのcomponentもexperimentalなので、使った島は公開できません。

## 宣言
```verse
# Returns the entity this emitter attributes perceptions to.
# Override for dynamic attribution.
# Defaults to the emitter's own entity.
GetRepresentedEntity<public>()<transacts>:entity_handle = external {}
```

## 関連
- [MakeEntityHandle](../SceneGraph/README.md)
- [entity_handle](../entity_handle/README.md)
- [hearing_detection_event](../hearing_detection_event/README.md)
