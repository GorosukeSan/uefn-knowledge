# MetaHuman / RigLogic / Groom: UE6 のプラグイン構成と使い始め方

> 要約: UE6でMetaHumanを使い始めたい人向けに、どのプラグインを有効にするかと、UE5系から移すときに置き換わったDNAまわりをまとめています。CreatorとAnimatorは自分で有効にします。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

UE6開発版のソースには、MetaHuman一式がプラグインとして入っています。最初から有効なのはMetaHuman SDKだけなので、作る側の機能を使いたい場合は自分で有効にします。

| 役目 | プラグイン | 状態 |
|---|---|---|
| SDK（読み込み・検証・配布） | MetaHuman SDK | 既定で有効。依存でRigLogicとGroom（HairStrands）も有効になる（推測） |
| Creator（エディタ内で作る・編集する） | MetaHuman Creator（`MetaHumanCharacter`） | Beta、既定で無効 |
| Animator（動画・深度・音声から顔のアニメを作る） | MetaHuman Animator（`MetaHumanAnimator`） | 正式版扱い。自分で有効にする |
| Live Link（顔のリアルタイム取り込み） | MetaHuman Live Link | 必要なら有効にする |

実行中に顔を動かしているのはRigLogicで、DNAの中の挙動データを評価しています。毛を担当するのはGroomで、表示方式はStrands・Cards・Meshesの3つです。

ほかにも、衣装や髪を差し替えるCollections（Beta）や、群衆用のMetaHuman Crowd（Experimental）などがあります。VerseのAPIには、MetaHuman・Groom・DNAは見当たりません。UEFNで使えるかどうかは、このソースからは分かりません（未確認）。

## PythonでCreatorを操作する

```python
# 未実行の例: MetaHuman を編集対象にしてレベルに置く
import unreal

subsystem = unreal.get_editor_subsystem(unreal.MetaHumanCharacterEditorSubsystem)
character = unreal.load_asset("/Game/MetaHumans/MH_Test")
if subsystem.try_add_object_to_edit(character):
    actor = subsystem.spawn_meta_human_actor(character)
    subsystem.remove_object_to_edit(character)
```

キャラクターアセットを編集対象にして、レベルに置く例です。まだ実行はしていません。入口は`unreal.MetaHumanCharacterEditorSubsystem`で、編集セッションを開いて、変更して、閉じるという流れになります。

肌・目・メイク・体型・顔の係数の設定や、DNAからの取り込み、自動リグ（`RequestAutoRigging`）の要求もできます。自動リグとテクスチャは、外部サービスへの要求とみられます（推測）。

## AIツール（MCP）から操作する

MCP向けのツールセットは、どれもExperimentalで既定は無効です。`AllMetaHumanToolsets`を使うと、まとめて有効にできます。

- MetaHumanGenerator: 作成、編集セッションの開始と終了、体型・肌・目・毛・衣装の取得と設定ができます。終了を呼ばないと編集が残るとみられます（推測）。
- MetaHumanAnimatorToolset: 撮影データからIdentityを作り、演技を処理してアニメを書き出します。
- CaptureManagerToolset: 撮影データを調べます。

GroomやRigLogic専用のツールセットはありません。

## DNAを扱う

`.dna`はInterchangeで取り込めます。Skeletal Meshへの付け替えと書き出しは`UDNAImporterLibrary`です。顔の評価は、Control RigのRigLogicノードか、AnimBPのノードで行います。

## UE5系のコードを移すとき

DNAは`UDNAAsset`（Legacy表示）から、`UDNAAssetUserData`と`UDNA`の組に変わりました。古い形を前提にしたコードのままだと、新しいDNAを見落としてしまいます。

顔DNAの適用は、`AlignFaceDNAWithBody`と新しい`ApplyFaceDNA`を使います。新しい方はDNAを書き換えません。テクスチャの取得は`RequestTextureSources`で、アニメを有効にする呼び出しは不要になりました。`MetaHumanRuntime`プラグインは非推奨になり、中身はSDKに移っています。

## 使う前に知っておくこと

Creatorは依存するプラグインが20個以上あります。有効にするとモデリングやDataflowなども一緒に入るので、エディタが重くなります。

Animatorのモジュールは多くがエディタ専用で、パッケージに入るのはRuntimeのものだけです。また、毛を別のメッシュに付けたい場合は、Groom Bindingが必要になります。

Scene Graphのスケルタル系から、MetaHumanの顔リグを直接扱う方法は見当たりません（未確認）。

## 関連
- [ModelingTools](ModelingTools.md)
- [ControlRig_IKRig](ControlRig_IKRig.md)
- [AnimNext](AnimNext.md)
