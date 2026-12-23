# Iris: enabling the new replication system and how it differs (UE6)

> Summary: Iris is compiled in but off at runtime by default. Use it with the plugin, `net.Iris.UseIrisReplication=1` and `net.SubObjects.DefaultUseSubObjectReplicationList=1`. Overrides of `ReplicateSubObjects` and `IsNetRelevantFor` are not used. Scene Graph entity replication requires Iris.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

Items marked "Checked in the editor" were verified in PIE with a dedicated server and one client.

## What it does

A rebuilt version of UE replication (sending state from server to clients). Values are quantized per type for comparison and delta sending, filters decide who receives, and priorities decide the order. Ordinary code using UPROPERTY and `GetLifetimeReplicatedProps` mostly works unchanged.

## How to use it

### Enabling it

1. Enable the Iris plugin (Beta) in the `.uproject`.
2. Add this to `DefaultEngine.ini`.

```ini
[SystemSettings]
net.Iris.UseIrisReplication=1
; without this an ensure fires on the first PIE
net.SubObjects.DefaultUseSubObjectReplicationList=1
; if you use the Push Model
Net.IsPushModelEnabled=1
```

The launch argument `-UseIrisReplication=1` / `=0` overrides everything, and the GameMode's `GameNetDriverReplicationSystem` can switch per map. Confirm with `using replication model Iris` in the log (Checked in the editor). The GameNetDriver permission is already in the default config.

### What to change in code

| Legacy approach | With Iris |
|---|---|
| `Replicated` / `ReplicatedUsing` / `DOREPLIFETIME_CONDITION` | Unchanged (RepNotify Checked in the editor) |
| Overriding `ReplicateSubObjects` | Not used; move to `AddReplicatedSubObject` |
| Struct `NetSerialize` | Not used automatically. If reflection is enough add to `SupportsStructNetSerializerList`; to quantize write an `FNetSerializer` |
| Overriding `IsNetRelevantFor` | Never called; express with filters or groups |
| ReplicationGraph | Not created |
| `FFastArraySerializer` | Works as is; for new code use `FIrisFastArraySerializer` |
| `ForceNetUpdate` | `net.Iris.EnableForceNetUpdate` is false by default |

Example of adding a struct (our own, Unverified).

```ini
[/Script/IrisCore.ReplicationStateDescriptorConfig]
+SupportsStructNetSerializerList=(StructName=MyStruct)
```

### Per-class tuning

Configure in `[/Script/IrisCore.ObjectReplicationBridgeConfig]`. The class names below are examples (Unverified).

```ini
[/Script/IrisCore.ObjectReplicationBridgeConfig]
+PollConfigs=(ClassName=/Script/MyGame.MyProp, PollFrequency=2, bIncludeSubclasses=true)
+FilterConfigs=(ClassName=/Script/MyGame.MyManager, DynamicFilterName=None)
+FilterConfigs=(ClassName=/Script/MyGame.MyServerOnly, DynamicFilterName=NotRouted)
+DeltaCompressionConfigs=(ClassName=/Script/MyGame.MyCharacter)
```

- `None` means always relevant, `NotRouted` means never sent. The standard spatial filter is `Spatial` (cell 20000, default cull distance 15000).
- Delta compression applies by default only to Pawn, PlayerState and a few others.
- For team-only objects create a group on `UReplicationSystem` and use `AddInclusionFilterGroup` and `SetGroupFilterStatus`.

## How it works

- One ReplicationSystem per NetDriver. It processes polling, quantization, filtering, prioritization and sending in that order.
- Filtering order: owner and connection, exclusion groups, dynamic filters, inclusion groups.
- Changes are found through Push Model marks or polling at `NetUpdateFrequency`. Dormant objects are not polled.
- Moving an actor outside its cull distance (`NetCullDistanceSquared`) stops it reaching the client; moving it back resumes (Checked in the editor).
- Each Scene Graph entity is one root object, and its replication assumes Iris. Entity dormancy is not supported.
- For large numbers of Mass entities there is the Experimental MassIrisReplication ([Mass](Mass.md)).

## Pitfalls

- The plugin alone, or the CVar alone, does not enable it.
- Subobjects only arrive through the registered list.
- The Push Model is effectively off by default (`Net.IsPushModelEnabled` false, `bWithPushModel` editor only). If you declare a property push-based and forget `MARK_PROPERTY_DIRTY`, it is never sent.
- A `NetPriority` below 1.0 on always-relevant or owner-only actors raises an ensure.
- Placed actors with `DORM_Initial` are not registered until flushed.
- TArrays are sent per element, so during packet loss the array may be momentarily inconsistent.
- If server and client differ in class layout or in the set of factories (plugins), objects may not be created.
- Replays (DemoNetDriver) do not use Iris.

## Related

- [Mass](Mass.md)
- [Mover](Mover.md)
- [Cadence](Cadence.md)
