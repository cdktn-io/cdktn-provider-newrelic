# `nrqlAlertCondition` Submodule <a name="`nrqlAlertCondition` Submodule" id="@cdktn/provider-newrelic.nrqlAlertCondition"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### NrqlAlertCondition <a name="NrqlAlertCondition" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition | newrelic_nrql_alert_condition}.

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertCondition(scope Construct, id *string, config NrqlAlertConditionConfig) NrqlAlertCondition
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig">NrqlAlertConditionConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig">NrqlAlertConditionConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addMoveTarget">AddMoveTarget</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.hasResourceMove">HasResourceMove</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.importFrom">ImportFrom</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.instanceFqn">InstanceFqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveFromId">MoveFromId</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveTo">MoveTo</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveToId">MoveToId</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putCritical">PutCritical</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putNrql">PutNrql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putOutlierConfiguration">PutOutlierConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTemplate">PutTemplate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTerm">PutTerm</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTimeouts">PutTimeouts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putWarning">PutWarning</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAccountId">ResetAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAggregationDelay">ResetAggregationDelay</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAggregationMethod">ResetAggregationMethod</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAggregationTimer">ResetAggregationTimer</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAggregationWindow">ResetAggregationWindow</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetBaselineDirection">ResetBaselineDirection</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetCloseViolationsOnExpiration">ResetCloseViolationsOnExpiration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetCritical">ResetCritical</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetDescription">ResetDescription</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetEnabled">ResetEnabled</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetEvaluationDelay">ResetEvaluationDelay</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetExpirationDuration">ResetExpirationDuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetFillOption">ResetFillOption</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetFillValue">ResetFillValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetId">ResetId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetIgnoreOnExpectedTermination">ResetIgnoreOnExpectedTermination</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetName">ResetName</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetNrql">ResetNrql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetOpenViolationOnExpiration">ResetOpenViolationOnExpiration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetOutlierConfiguration">ResetOutlierConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetRunbookUrl">ResetRunbookUrl</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetSignalSeasonality">ResetSignalSeasonality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetSlideBy">ResetSlideBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTargetEntity">ResetTargetEntity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTemplate">ResetTemplate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTerm">ResetTerm</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTimeouts">ResetTimeouts</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTitleTemplate">ResetTitleTemplate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetType">ResetType</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetViolationTimeLimit">ResetViolationTimeLimit</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetViolationTimeLimitSeconds">ResetViolationTimeLimitSeconds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetWarning">ResetWarning</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `AddMoveTarget` <a name="AddMoveTarget" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addMoveTarget"></a>

```go
func AddMoveTarget(moveTarget *string)
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.addMoveTarget.parameter.moveTarget"></a>

- *Type:* *string

The string move target that will correspond to this resource.

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `HasResourceMove` <a name="HasResourceMove" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.hasResourceMove"></a>

```go
func HasResourceMove() interface{}
```

##### `ImportFrom` <a name="ImportFrom" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.importFrom"></a>

```go
func ImportFrom(id *string, provider TerraformProvider)
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.importFrom.parameter.id"></a>

- *Type:* *string

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.importFrom.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `MoveFromId` <a name="MoveFromId" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveFromId"></a>

```go
func MoveFromId(id *string)
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveFromId.parameter.id"></a>

- *Type:* *string

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `MoveTo` <a name="MoveTo" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveTo"></a>

```go
func MoveTo(moveTarget *string, index interface{})
```

Moves this resource to the target resource given by moveTarget.

###### `moveTarget`<sup>Required</sup> <a name="moveTarget" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveTo.parameter.moveTarget"></a>

- *Type:* *string

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveTo.parameter.index"></a>

- *Type:* interface{}

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `MoveToId` <a name="MoveToId" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveToId"></a>

```go
func MoveToId(id *string)
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.moveToId.parameter.id"></a>

- *Type:* *string

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `PutCritical` <a name="PutCritical" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putCritical"></a>

```go
func PutCritical(value NrqlAlertConditionCritical)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putCritical.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical">NrqlAlertConditionCritical</a>

---

##### `PutNrql` <a name="PutNrql" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putNrql"></a>

```go
func PutNrql(value NrqlAlertConditionNrql)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putNrql.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql">NrqlAlertConditionNrql</a>

---

##### `PutOutlierConfiguration` <a name="PutOutlierConfiguration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putOutlierConfiguration"></a>

```go
func PutOutlierConfiguration(value NrqlAlertConditionOutlierConfiguration)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putOutlierConfiguration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration">NrqlAlertConditionOutlierConfiguration</a>

---

##### `PutTemplate` <a name="PutTemplate" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTemplate"></a>

```go
func PutTemplate(value NrqlAlertConditionTemplate)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTemplate.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate">NrqlAlertConditionTemplate</a>

---

##### `PutTerm` <a name="PutTerm" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTerm"></a>

```go
func PutTerm(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTerm.parameter.value"></a>

- *Type:* interface{}

---

##### `PutTimeouts` <a name="PutTimeouts" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTimeouts"></a>

```go
func PutTimeouts(value NrqlAlertConditionTimeouts)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putTimeouts.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts">NrqlAlertConditionTimeouts</a>

---

##### `PutWarning` <a name="PutWarning" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putWarning"></a>

```go
func PutWarning(value NrqlAlertConditionWarning)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.putWarning.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning">NrqlAlertConditionWarning</a>

---

##### `ResetAccountId` <a name="ResetAccountId" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAccountId"></a>

```go
func ResetAccountId()
```

##### `ResetAggregationDelay` <a name="ResetAggregationDelay" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAggregationDelay"></a>

```go
func ResetAggregationDelay()
```

##### `ResetAggregationMethod` <a name="ResetAggregationMethod" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAggregationMethod"></a>

```go
func ResetAggregationMethod()
```

##### `ResetAggregationTimer` <a name="ResetAggregationTimer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAggregationTimer"></a>

```go
func ResetAggregationTimer()
```

##### `ResetAggregationWindow` <a name="ResetAggregationWindow" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetAggregationWindow"></a>

```go
func ResetAggregationWindow()
```

##### `ResetBaselineDirection` <a name="ResetBaselineDirection" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetBaselineDirection"></a>

```go
func ResetBaselineDirection()
```

##### `ResetCloseViolationsOnExpiration` <a name="ResetCloseViolationsOnExpiration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetCloseViolationsOnExpiration"></a>

```go
func ResetCloseViolationsOnExpiration()
```

##### `ResetCritical` <a name="ResetCritical" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetCritical"></a>

```go
func ResetCritical()
```

##### `ResetDescription` <a name="ResetDescription" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetDescription"></a>

```go
func ResetDescription()
```

##### `ResetEnabled` <a name="ResetEnabled" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetEnabled"></a>

```go
func ResetEnabled()
```

##### `ResetEvaluationDelay` <a name="ResetEvaluationDelay" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetEvaluationDelay"></a>

```go
func ResetEvaluationDelay()
```

##### `ResetExpirationDuration` <a name="ResetExpirationDuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetExpirationDuration"></a>

```go
func ResetExpirationDuration()
```

##### `ResetFillOption` <a name="ResetFillOption" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetFillOption"></a>

```go
func ResetFillOption()
```

##### `ResetFillValue` <a name="ResetFillValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetFillValue"></a>

```go
func ResetFillValue()
```

##### `ResetId` <a name="ResetId" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetId"></a>

```go
func ResetId()
```

##### `ResetIgnoreOnExpectedTermination` <a name="ResetIgnoreOnExpectedTermination" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetIgnoreOnExpectedTermination"></a>

```go
func ResetIgnoreOnExpectedTermination()
```

##### `ResetName` <a name="ResetName" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetName"></a>

```go
func ResetName()
```

##### `ResetNrql` <a name="ResetNrql" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetNrql"></a>

```go
func ResetNrql()
```

##### `ResetOpenViolationOnExpiration` <a name="ResetOpenViolationOnExpiration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetOpenViolationOnExpiration"></a>

```go
func ResetOpenViolationOnExpiration()
```

##### `ResetOutlierConfiguration` <a name="ResetOutlierConfiguration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetOutlierConfiguration"></a>

```go
func ResetOutlierConfiguration()
```

##### `ResetRunbookUrl` <a name="ResetRunbookUrl" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetRunbookUrl"></a>

```go
func ResetRunbookUrl()
```

##### `ResetSignalSeasonality` <a name="ResetSignalSeasonality" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetSignalSeasonality"></a>

```go
func ResetSignalSeasonality()
```

##### `ResetSlideBy` <a name="ResetSlideBy" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetSlideBy"></a>

```go
func ResetSlideBy()
```

##### `ResetTargetEntity` <a name="ResetTargetEntity" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTargetEntity"></a>

```go
func ResetTargetEntity()
```

##### `ResetTemplate` <a name="ResetTemplate" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTemplate"></a>

```go
func ResetTemplate()
```

##### `ResetTerm` <a name="ResetTerm" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTerm"></a>

```go
func ResetTerm()
```

##### `ResetTimeouts` <a name="ResetTimeouts" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTimeouts"></a>

```go
func ResetTimeouts()
```

##### `ResetTitleTemplate` <a name="ResetTitleTemplate" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetTitleTemplate"></a>

```go
func ResetTitleTemplate()
```

##### `ResetType` <a name="ResetType" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetType"></a>

```go
func ResetType()
```

##### `ResetViolationTimeLimit` <a name="ResetViolationTimeLimit" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetViolationTimeLimit"></a>

```go
func ResetViolationTimeLimit()
```

##### `ResetViolationTimeLimitSeconds` <a name="ResetViolationTimeLimitSeconds" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetViolationTimeLimitSeconds"></a>

```go
func ResetViolationTimeLimitSeconds()
```

##### `ResetWarning` <a name="ResetWarning" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.resetWarning"></a>

```go
func ResetWarning()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isTerraformResource">IsTerraformResource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a NrqlAlertCondition resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NrqlAlertCondition_IsConstruct(x interface{}) *bool
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NrqlAlertCondition_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformResource` <a name="IsTerraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isTerraformResource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NrqlAlertCondition_IsTerraformResource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.isTerraformResource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NrqlAlertCondition_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a NrqlAlertCondition resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the NrqlAlertCondition to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing NrqlAlertCondition that should be imported.

Refer to the {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the NrqlAlertCondition to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.critical">Critical</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference">NrqlAlertConditionCriticalOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.entityGuid">EntityGuid</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.nrql">Nrql</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference">NrqlAlertConditionNrqlOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.outlierConfiguration">OutlierConfiguration</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference">NrqlAlertConditionOutlierConfigurationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.template">Template</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference">NrqlAlertConditionTemplateOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.term">Term</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList">NrqlAlertConditionTermList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.timeouts">Timeouts</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference">NrqlAlertConditionTimeoutsOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.warning">Warning</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference">NrqlAlertConditionWarningOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.accountIdInput">AccountIdInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationDelayInput">AggregationDelayInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationMethodInput">AggregationMethodInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationTimerInput">AggregationTimerInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationWindowInput">AggregationWindowInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.baselineDirectionInput">BaselineDirectionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.closeViolationsOnExpirationInput">CloseViolationsOnExpirationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.criticalInput">CriticalInput</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical">NrqlAlertConditionCritical</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.descriptionInput">DescriptionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.enabledInput">EnabledInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.evaluationDelayInput">EvaluationDelayInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.expirationDurationInput">ExpirationDurationInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fillOptionInput">FillOptionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fillValueInput">FillValueInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.idInput">IdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.ignoreOnExpectedTerminationInput">IgnoreOnExpectedTerminationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.nrqlInput">NrqlInput</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql">NrqlAlertConditionNrql</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.openViolationOnExpirationInput">OpenViolationOnExpirationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.outlierConfigurationInput">OutlierConfigurationInput</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration">NrqlAlertConditionOutlierConfiguration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.policyIdInput">PolicyIdInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.runbookUrlInput">RunbookUrlInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.signalSeasonalityInput">SignalSeasonalityInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.slideByInput">SlideByInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.targetEntityInput">TargetEntityInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.templateInput">TemplateInput</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate">NrqlAlertConditionTemplate</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.termInput">TermInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.timeoutsInput">TimeoutsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.titleTemplateInput">TitleTemplateInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.typeInput">TypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.violationTimeLimitInput">ViolationTimeLimitInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.violationTimeLimitSecondsInput">ViolationTimeLimitSecondsInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.warningInput">WarningInput</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning">NrqlAlertConditionWarning</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.accountId">AccountId</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationDelay">AggregationDelay</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationMethod">AggregationMethod</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationTimer">AggregationTimer</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationWindow">AggregationWindow</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.baselineDirection">BaselineDirection</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.closeViolationsOnExpiration">CloseViolationsOnExpiration</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.description">Description</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.enabled">Enabled</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.evaluationDelay">EvaluationDelay</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.expirationDuration">ExpirationDuration</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fillOption">FillOption</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fillValue">FillValue</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.ignoreOnExpectedTermination">IgnoreOnExpectedTermination</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.openViolationOnExpiration">OpenViolationOnExpiration</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.policyId">PolicyId</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.runbookUrl">RunbookUrl</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.signalSeasonality">SignalSeasonality</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.slideBy">SlideBy</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.targetEntity">TargetEntity</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.titleTemplate">TitleTemplate</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.type">Type</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.violationTimeLimit">ViolationTimeLimit</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.violationTimeLimitSeconds">ViolationTimeLimitSeconds</a></code> | <code>*f64</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.connection"></a>

```go
func Connection() interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.provisioners"></a>

```go
func Provisioners() *[]interface{}
```

- *Type:* *[]interface{}

---

##### `Critical`<sup>Required</sup> <a name="Critical" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.critical"></a>

```go
func Critical() NrqlAlertConditionCriticalOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference">NrqlAlertConditionCriticalOutputReference</a>

---

##### `EntityGuid`<sup>Required</sup> <a name="EntityGuid" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.entityGuid"></a>

```go
func EntityGuid() *string
```

- *Type:* *string

---

##### `Nrql`<sup>Required</sup> <a name="Nrql" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.nrql"></a>

```go
func Nrql() NrqlAlertConditionNrqlOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference">NrqlAlertConditionNrqlOutputReference</a>

---

##### `OutlierConfiguration`<sup>Required</sup> <a name="OutlierConfiguration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.outlierConfiguration"></a>

```go
func OutlierConfiguration() NrqlAlertConditionOutlierConfigurationOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference">NrqlAlertConditionOutlierConfigurationOutputReference</a>

---

##### `Template`<sup>Required</sup> <a name="Template" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.template"></a>

```go
func Template() NrqlAlertConditionTemplateOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference">NrqlAlertConditionTemplateOutputReference</a>

---

##### `Term`<sup>Required</sup> <a name="Term" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.term"></a>

```go
func Term() NrqlAlertConditionTermList
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList">NrqlAlertConditionTermList</a>

---

##### `Timeouts`<sup>Required</sup> <a name="Timeouts" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.timeouts"></a>

```go
func Timeouts() NrqlAlertConditionTimeoutsOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference">NrqlAlertConditionTimeoutsOutputReference</a>

---

##### `Warning`<sup>Required</sup> <a name="Warning" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.warning"></a>

```go
func Warning() NrqlAlertConditionWarningOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference">NrqlAlertConditionWarningOutputReference</a>

---

##### `AccountIdInput`<sup>Optional</sup> <a name="AccountIdInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.accountIdInput"></a>

```go
func AccountIdInput() *f64
```

- *Type:* *f64

---

##### `AggregationDelayInput`<sup>Optional</sup> <a name="AggregationDelayInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationDelayInput"></a>

```go
func AggregationDelayInput() *string
```

- *Type:* *string

---

##### `AggregationMethodInput`<sup>Optional</sup> <a name="AggregationMethodInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationMethodInput"></a>

```go
func AggregationMethodInput() *string
```

- *Type:* *string

---

##### `AggregationTimerInput`<sup>Optional</sup> <a name="AggregationTimerInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationTimerInput"></a>

```go
func AggregationTimerInput() *string
```

- *Type:* *string

---

##### `AggregationWindowInput`<sup>Optional</sup> <a name="AggregationWindowInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationWindowInput"></a>

```go
func AggregationWindowInput() *f64
```

- *Type:* *f64

---

##### `BaselineDirectionInput`<sup>Optional</sup> <a name="BaselineDirectionInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.baselineDirectionInput"></a>

```go
func BaselineDirectionInput() *string
```

- *Type:* *string

---

##### `CloseViolationsOnExpirationInput`<sup>Optional</sup> <a name="CloseViolationsOnExpirationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.closeViolationsOnExpirationInput"></a>

```go
func CloseViolationsOnExpirationInput() interface{}
```

- *Type:* interface{}

---

##### `CriticalInput`<sup>Optional</sup> <a name="CriticalInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.criticalInput"></a>

```go
func CriticalInput() NrqlAlertConditionCritical
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical">NrqlAlertConditionCritical</a>

---

##### `DescriptionInput`<sup>Optional</sup> <a name="DescriptionInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.descriptionInput"></a>

```go
func DescriptionInput() *string
```

- *Type:* *string

---

##### `EnabledInput`<sup>Optional</sup> <a name="EnabledInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.enabledInput"></a>

```go
func EnabledInput() interface{}
```

- *Type:* interface{}

---

##### `EvaluationDelayInput`<sup>Optional</sup> <a name="EvaluationDelayInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.evaluationDelayInput"></a>

```go
func EvaluationDelayInput() *f64
```

- *Type:* *f64

---

##### `ExpirationDurationInput`<sup>Optional</sup> <a name="ExpirationDurationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.expirationDurationInput"></a>

```go
func ExpirationDurationInput() *f64
```

- *Type:* *f64

---

##### `FillOptionInput`<sup>Optional</sup> <a name="FillOptionInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fillOptionInput"></a>

```go
func FillOptionInput() *string
```

- *Type:* *string

---

##### `FillValueInput`<sup>Optional</sup> <a name="FillValueInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fillValueInput"></a>

```go
func FillValueInput() *f64
```

- *Type:* *f64

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.idInput"></a>

```go
func IdInput() *string
```

- *Type:* *string

---

##### `IgnoreOnExpectedTerminationInput`<sup>Optional</sup> <a name="IgnoreOnExpectedTerminationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.ignoreOnExpectedTerminationInput"></a>

```go
func IgnoreOnExpectedTerminationInput() interface{}
```

- *Type:* interface{}

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `NrqlInput`<sup>Optional</sup> <a name="NrqlInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.nrqlInput"></a>

```go
func NrqlInput() NrqlAlertConditionNrql
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql">NrqlAlertConditionNrql</a>

---

##### `OpenViolationOnExpirationInput`<sup>Optional</sup> <a name="OpenViolationOnExpirationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.openViolationOnExpirationInput"></a>

```go
func OpenViolationOnExpirationInput() interface{}
```

- *Type:* interface{}

---

##### `OutlierConfigurationInput`<sup>Optional</sup> <a name="OutlierConfigurationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.outlierConfigurationInput"></a>

```go
func OutlierConfigurationInput() NrqlAlertConditionOutlierConfiguration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration">NrqlAlertConditionOutlierConfiguration</a>

---

##### `PolicyIdInput`<sup>Optional</sup> <a name="PolicyIdInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.policyIdInput"></a>

```go
func PolicyIdInput() *f64
```

- *Type:* *f64

---

##### `RunbookUrlInput`<sup>Optional</sup> <a name="RunbookUrlInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.runbookUrlInput"></a>

```go
func RunbookUrlInput() *string
```

- *Type:* *string

---

##### `SignalSeasonalityInput`<sup>Optional</sup> <a name="SignalSeasonalityInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.signalSeasonalityInput"></a>

```go
func SignalSeasonalityInput() *string
```

- *Type:* *string

---

##### `SlideByInput`<sup>Optional</sup> <a name="SlideByInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.slideByInput"></a>

```go
func SlideByInput() *f64
```

- *Type:* *f64

---

##### `TargetEntityInput`<sup>Optional</sup> <a name="TargetEntityInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.targetEntityInput"></a>

```go
func TargetEntityInput() *string
```

- *Type:* *string

---

##### `TemplateInput`<sup>Optional</sup> <a name="TemplateInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.templateInput"></a>

```go
func TemplateInput() NrqlAlertConditionTemplate
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate">NrqlAlertConditionTemplate</a>

---

##### `TermInput`<sup>Optional</sup> <a name="TermInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.termInput"></a>

```go
func TermInput() interface{}
```

- *Type:* interface{}

---

##### `TimeoutsInput`<sup>Optional</sup> <a name="TimeoutsInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.timeoutsInput"></a>

```go
func TimeoutsInput() interface{}
```

- *Type:* interface{}

---

##### `TitleTemplateInput`<sup>Optional</sup> <a name="TitleTemplateInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.titleTemplateInput"></a>

```go
func TitleTemplateInput() *string
```

- *Type:* *string

---

##### `TypeInput`<sup>Optional</sup> <a name="TypeInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.typeInput"></a>

```go
func TypeInput() *string
```

- *Type:* *string

---

##### `ViolationTimeLimitInput`<sup>Optional</sup> <a name="ViolationTimeLimitInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.violationTimeLimitInput"></a>

```go
func ViolationTimeLimitInput() *string
```

- *Type:* *string

---

##### `ViolationTimeLimitSecondsInput`<sup>Optional</sup> <a name="ViolationTimeLimitSecondsInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.violationTimeLimitSecondsInput"></a>

```go
func ViolationTimeLimitSecondsInput() *f64
```

- *Type:* *f64

---

##### `WarningInput`<sup>Optional</sup> <a name="WarningInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.warningInput"></a>

```go
func WarningInput() NrqlAlertConditionWarning
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning">NrqlAlertConditionWarning</a>

---

##### `AccountId`<sup>Required</sup> <a name="AccountId" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.accountId"></a>

```go
func AccountId() *f64
```

- *Type:* *f64

---

##### `AggregationDelay`<sup>Required</sup> <a name="AggregationDelay" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationDelay"></a>

```go
func AggregationDelay() *string
```

- *Type:* *string

---

##### `AggregationMethod`<sup>Required</sup> <a name="AggregationMethod" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationMethod"></a>

```go
func AggregationMethod() *string
```

- *Type:* *string

---

##### `AggregationTimer`<sup>Required</sup> <a name="AggregationTimer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationTimer"></a>

```go
func AggregationTimer() *string
```

- *Type:* *string

---

##### `AggregationWindow`<sup>Required</sup> <a name="AggregationWindow" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.aggregationWindow"></a>

```go
func AggregationWindow() *f64
```

- *Type:* *f64

---

##### `BaselineDirection`<sup>Required</sup> <a name="BaselineDirection" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.baselineDirection"></a>

```go
func BaselineDirection() *string
```

- *Type:* *string

---

##### `CloseViolationsOnExpiration`<sup>Required</sup> <a name="CloseViolationsOnExpiration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.closeViolationsOnExpiration"></a>

```go
func CloseViolationsOnExpiration() interface{}
```

- *Type:* interface{}

---

##### `Description`<sup>Required</sup> <a name="Description" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.description"></a>

```go
func Description() *string
```

- *Type:* *string

---

##### `Enabled`<sup>Required</sup> <a name="Enabled" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.enabled"></a>

```go
func Enabled() interface{}
```

- *Type:* interface{}

---

##### `EvaluationDelay`<sup>Required</sup> <a name="EvaluationDelay" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.evaluationDelay"></a>

```go
func EvaluationDelay() *f64
```

- *Type:* *f64

---

##### `ExpirationDuration`<sup>Required</sup> <a name="ExpirationDuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.expirationDuration"></a>

```go
func ExpirationDuration() *f64
```

- *Type:* *f64

---

##### `FillOption`<sup>Required</sup> <a name="FillOption" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fillOption"></a>

```go
func FillOption() *string
```

- *Type:* *string

---

##### `FillValue`<sup>Required</sup> <a name="FillValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.fillValue"></a>

```go
func FillValue() *f64
```

- *Type:* *f64

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `IgnoreOnExpectedTermination`<sup>Required</sup> <a name="IgnoreOnExpectedTermination" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.ignoreOnExpectedTermination"></a>

```go
func IgnoreOnExpectedTermination() interface{}
```

- *Type:* interface{}

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `OpenViolationOnExpiration`<sup>Required</sup> <a name="OpenViolationOnExpiration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.openViolationOnExpiration"></a>

```go
func OpenViolationOnExpiration() interface{}
```

- *Type:* interface{}

---

##### `PolicyId`<sup>Required</sup> <a name="PolicyId" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.policyId"></a>

```go
func PolicyId() *f64
```

- *Type:* *f64

---

##### `RunbookUrl`<sup>Required</sup> <a name="RunbookUrl" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.runbookUrl"></a>

```go
func RunbookUrl() *string
```

- *Type:* *string

---

##### `SignalSeasonality`<sup>Required</sup> <a name="SignalSeasonality" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.signalSeasonality"></a>

```go
func SignalSeasonality() *string
```

- *Type:* *string

---

##### `SlideBy`<sup>Required</sup> <a name="SlideBy" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.slideBy"></a>

```go
func SlideBy() *f64
```

- *Type:* *f64

---

##### `TargetEntity`<sup>Required</sup> <a name="TargetEntity" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.targetEntity"></a>

```go
func TargetEntity() *string
```

- *Type:* *string

---

##### `TitleTemplate`<sup>Required</sup> <a name="TitleTemplate" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.titleTemplate"></a>

```go
func TitleTemplate() *string
```

- *Type:* *string

---

##### `Type`<sup>Required</sup> <a name="Type" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.type"></a>

```go
func Type() *string
```

- *Type:* *string

---

##### `ViolationTimeLimit`<sup>Required</sup> <a name="ViolationTimeLimit" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.violationTimeLimit"></a>

```go
func ViolationTimeLimit() *string
```

- *Type:* *string

---

##### `ViolationTimeLimitSeconds`<sup>Required</sup> <a name="ViolationTimeLimitSeconds" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.violationTimeLimitSeconds"></a>

```go
func ViolationTimeLimitSeconds() *f64
```

- *Type:* *f64

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertCondition.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### NrqlAlertConditionConfig <a name="NrqlAlertConditionConfig" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	PolicyId: *f64,
	AccountId: *f64,
	AggregationDelay: *string,
	AggregationMethod: *string,
	AggregationTimer: *string,
	AggregationWindow: *f64,
	BaselineDirection: *string,
	CloseViolationsOnExpiration: interface{},
	Critical: github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17.nrqlAlertCondition.NrqlAlertConditionCritical,
	Description: *string,
	Enabled: interface{},
	EvaluationDelay: *f64,
	ExpirationDuration: *f64,
	FillOption: *string,
	FillValue: *f64,
	Id: *string,
	IgnoreOnExpectedTermination: interface{},
	Name: *string,
	Nrql: github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17.nrqlAlertCondition.NrqlAlertConditionNrql,
	OpenViolationOnExpiration: interface{},
	OutlierConfiguration: github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration,
	RunbookUrl: *string,
	SignalSeasonality: *string,
	SlideBy: *f64,
	TargetEntity: *string,
	Template: github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17.nrqlAlertCondition.NrqlAlertConditionTemplate,
	Term: interface{},
	Timeouts: github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17.nrqlAlertCondition.NrqlAlertConditionTimeouts,
	TitleTemplate: *string,
	Type: *string,
	ViolationTimeLimit: *string,
	ViolationTimeLimitSeconds: *f64,
	Warning: github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17.nrqlAlertCondition.NrqlAlertConditionWarning,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.policyId">PolicyId</a></code> | <code>*f64</code> | The ID of the policy where this condition should be used. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.accountId">AccountId</a></code> | <code>*f64</code> | The New Relic account ID for managing your NRQL alert conditions. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.aggregationDelay">AggregationDelay</a></code> | <code>*string</code> | How long we wait for data that belongs in each aggregation window. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.aggregationMethod">AggregationMethod</a></code> | <code>*string</code> | The method that determines when we consider an aggregation window to be complete so that we can evaluate the signal for incidents. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.aggregationTimer">AggregationTimer</a></code> | <code>*string</code> | How long we wait after each data point arrives to make sure we've processed the whole batch. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.aggregationWindow">AggregationWindow</a></code> | <code>*f64</code> | The duration of the time window used to evaluate the NRQL query, in seconds. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.baselineDirection">BaselineDirection</a></code> | <code>*string</code> | The baseline direction of a baseline NRQL alert condition. Valid values are: 'LOWER_ONLY', 'UPPER_AND_LOWER', 'UPPER_ONLY' (case insensitive). |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.closeViolationsOnExpiration">CloseViolationsOnExpiration</a></code> | <code>interface{}</code> | Whether to close all open incidents when the signal expires. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.critical">Critical</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical">NrqlAlertConditionCritical</a></code> | critical block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.description">Description</a></code> | <code>*string</code> | The description of the NRQL alert condition. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.enabled">Enabled</a></code> | <code>interface{}</code> | Whether or not to enable the alert condition. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.evaluationDelay">EvaluationDelay</a></code> | <code>*f64</code> | How long we wait until the signal starts evaluating. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.expirationDuration">ExpirationDuration</a></code> | <code>*f64</code> | The amount of time (in seconds) to wait before considering the signal expired. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.fillOption">FillOption</a></code> | <code>*string</code> | Which strategy to use when filling gaps in the signal. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.fillValue">FillValue</a></code> | <code>*f64</code> | If using the 'static' fill option, this value will be used for filling gaps in the signal. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.id">Id</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#id \| NrqlAlertCondition#id}. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.ignoreOnExpectedTermination">IgnoreOnExpectedTermination</a></code> | <code>interface{}</code> | Whether to ignore expected termination of a signal when considering whether to create a loss of signal incident. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.name">Name</a></code> | <code>*string</code> | The title of the condition. Required without a template. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.nrql">Nrql</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql">NrqlAlertConditionNrql</a></code> | nrql block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.openViolationOnExpiration">OpenViolationOnExpiration</a></code> | <code>interface{}</code> | Whether to create a new incident to capture that the signal expired. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.outlierConfiguration">OutlierConfiguration</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration">NrqlAlertConditionOutlierConfiguration</a></code> | outlier_configuration block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.runbookUrl">RunbookUrl</a></code> | <code>*string</code> | Runbook URL to display in notifications. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.signalSeasonality">SignalSeasonality</a></code> | <code>*string</code> | Seasonality under which a condition's signal(s) are evaluated. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.slideBy">SlideBy</a></code> | <code>*f64</code> | The duration of overlapping time windows used to smooth the chart line, in seconds. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.targetEntity">TargetEntity</a></code> | <code>*string</code> | BETA PREVIEW: the `target_entity` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.template">Template</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate">NrqlAlertConditionTemplate</a></code> | template block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.term">Term</a></code> | <code>interface{}</code> | term block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.timeouts">Timeouts</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts">NrqlAlertConditionTimeouts</a></code> | timeouts block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.titleTemplate">TitleTemplate</a></code> | <code>*string</code> | This field allows you to create a custom title to be used when incidents are opened by the condition. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.type">Type</a></code> | <code>*string</code> | The type of NRQL alert condition to create. Valid values are: 'static', 'baseline', 'outlier'. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.violationTimeLimit">ViolationTimeLimit</a></code> | <code>*string</code> | Sets a time limit, in hours, that will automatically force-close a long-lasting incident after the time limit you select. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.violationTimeLimitSeconds">ViolationTimeLimitSeconds</a></code> | <code>*f64</code> | Sets a time limit, in seconds, that will automatically force-close a long-lasting incident after the time limit you select. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.warning">Warning</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning">NrqlAlertConditionWarning</a></code> | warning block. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `PolicyId`<sup>Required</sup> <a name="PolicyId" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.policyId"></a>

```go
PolicyId *f64
```

- *Type:* *f64

The ID of the policy where this condition should be used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#policy_id | NrqlAlertCondition#policy_id}

---

##### `AccountId`<sup>Optional</sup> <a name="AccountId" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.accountId"></a>

```go
AccountId *f64
```

- *Type:* *f64

The New Relic account ID for managing your NRQL alert conditions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#account_id | NrqlAlertCondition#account_id}

---

##### `AggregationDelay`<sup>Optional</sup> <a name="AggregationDelay" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.aggregationDelay"></a>

```go
AggregationDelay *string
```

- *Type:* *string

How long we wait for data that belongs in each aggregation window.

Depending on your data, a longer delay may increase accuracy but delay notifications. Use aggregationDelay with the EVENT_FLOW and CADENCE aggregation methods.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#aggregation_delay | NrqlAlertCondition#aggregation_delay}

---

##### `AggregationMethod`<sup>Optional</sup> <a name="AggregationMethod" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.aggregationMethod"></a>

```go
AggregationMethod *string
```

- *Type:* *string

The method that determines when we consider an aggregation window to be complete so that we can evaluate the signal for incidents.

Default is EVENT_FLOW.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#aggregation_method | NrqlAlertCondition#aggregation_method}

---

##### `AggregationTimer`<sup>Optional</sup> <a name="AggregationTimer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.aggregationTimer"></a>

```go
AggregationTimer *string
```

- *Type:* *string

How long we wait after each data point arrives to make sure we've processed the whole batch.

Use aggregationTimer with the EVENT_TIMER aggregation method.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#aggregation_timer | NrqlAlertCondition#aggregation_timer}

---

##### `AggregationWindow`<sup>Optional</sup> <a name="AggregationWindow" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.aggregationWindow"></a>

```go
AggregationWindow *f64
```

- *Type:* *f64

The duration of the time window used to evaluate the NRQL query, in seconds.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#aggregation_window | NrqlAlertCondition#aggregation_window}

---

##### `BaselineDirection`<sup>Optional</sup> <a name="BaselineDirection" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.baselineDirection"></a>

```go
BaselineDirection *string
```

- *Type:* *string

The baseline direction of a baseline NRQL alert condition. Valid values are: 'LOWER_ONLY', 'UPPER_AND_LOWER', 'UPPER_ONLY' (case insensitive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#baseline_direction | NrqlAlertCondition#baseline_direction}

---

##### `CloseViolationsOnExpiration`<sup>Optional</sup> <a name="CloseViolationsOnExpiration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.closeViolationsOnExpiration"></a>

```go
CloseViolationsOnExpiration interface{}
```

- *Type:* interface{}

Whether to close all open incidents when the signal expires.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#close_violations_on_expiration | NrqlAlertCondition#close_violations_on_expiration}

---

##### `Critical`<sup>Optional</sup> <a name="Critical" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.critical"></a>

```go
Critical NrqlAlertConditionCritical
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical">NrqlAlertConditionCritical</a>

critical block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#critical | NrqlAlertCondition#critical}

---

##### `Description`<sup>Optional</sup> <a name="Description" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.description"></a>

```go
Description *string
```

- *Type:* *string

The description of the NRQL alert condition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#description | NrqlAlertCondition#description}

---

##### `Enabled`<sup>Optional</sup> <a name="Enabled" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.enabled"></a>

```go
Enabled interface{}
```

- *Type:* interface{}

Whether or not to enable the alert condition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#enabled | NrqlAlertCondition#enabled}

---

##### `EvaluationDelay`<sup>Optional</sup> <a name="EvaluationDelay" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.evaluationDelay"></a>

```go
EvaluationDelay *f64
```

- *Type:* *f64

How long we wait until the signal starts evaluating.

The maximum delay is 7200 seconds (120 minutes). To turn off the delay, set it to 0 or leave it out.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#evaluation_delay | NrqlAlertCondition#evaluation_delay}

---

##### `ExpirationDuration`<sup>Optional</sup> <a name="ExpirationDuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.expirationDuration"></a>

```go
ExpirationDuration *f64
```

- *Type:* *f64

The amount of time (in seconds) to wait before considering the signal expired.

Must be in the range of 30 to 172800 (inclusive)

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#expiration_duration | NrqlAlertCondition#expiration_duration}

---

##### `FillOption`<sup>Optional</sup> <a name="FillOption" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.fillOption"></a>

```go
FillOption *string
```

- *Type:* *string

Which strategy to use when filling gaps in the signal.

If static, the 'fill value' will be used for filling gaps in the signal. Valid values are: 'NONE', 'LAST_VALUE', or 'STATIC' (case insensitive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#fill_option | NrqlAlertCondition#fill_option}

---

##### `FillValue`<sup>Optional</sup> <a name="FillValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.fillValue"></a>

```go
FillValue *f64
```

- *Type:* *f64

If using the 'static' fill option, this value will be used for filling gaps in the signal.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#fill_value | NrqlAlertCondition#fill_value}

---

##### `Id`<sup>Optional</sup> <a name="Id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.id"></a>

```go
Id *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#id | NrqlAlertCondition#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `IgnoreOnExpectedTermination`<sup>Optional</sup> <a name="IgnoreOnExpectedTermination" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.ignoreOnExpectedTermination"></a>

```go
IgnoreOnExpectedTermination interface{}
```

- *Type:* interface{}

Whether to ignore expected termination of a signal when considering whether to create a loss of signal incident.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#ignore_on_expected_termination | NrqlAlertCondition#ignore_on_expected_termination}

---

##### `Name`<sup>Optional</sup> <a name="Name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.name"></a>

```go
Name *string
```

- *Type:* *string

The title of the condition. Required without a template.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#name | NrqlAlertCondition#name}

---

##### `Nrql`<sup>Optional</sup> <a name="Nrql" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.nrql"></a>

```go
Nrql NrqlAlertConditionNrql
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql">NrqlAlertConditionNrql</a>

nrql block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#nrql | NrqlAlertCondition#nrql}

---

##### `OpenViolationOnExpiration`<sup>Optional</sup> <a name="OpenViolationOnExpiration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.openViolationOnExpiration"></a>

```go
OpenViolationOnExpiration interface{}
```

- *Type:* interface{}

Whether to create a new incident to capture that the signal expired.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#open_violation_on_expiration | NrqlAlertCondition#open_violation_on_expiration}

---

##### `OutlierConfiguration`<sup>Optional</sup> <a name="OutlierConfiguration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.outlierConfiguration"></a>

```go
OutlierConfiguration NrqlAlertConditionOutlierConfiguration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration">NrqlAlertConditionOutlierConfiguration</a>

outlier_configuration block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#outlier_configuration | NrqlAlertCondition#outlier_configuration}

---

##### `RunbookUrl`<sup>Optional</sup> <a name="RunbookUrl" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.runbookUrl"></a>

```go
RunbookUrl *string
```

- *Type:* *string

Runbook URL to display in notifications.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#runbook_url | NrqlAlertCondition#runbook_url}

---

##### `SignalSeasonality`<sup>Optional</sup> <a name="SignalSeasonality" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.signalSeasonality"></a>

```go
SignalSeasonality *string
```

- *Type:* *string

Seasonality under which a condition's signal(s) are evaluated.

Valid values are: 'NEW_RELIC_CALCULATION', 'HOURLY', 'DAILY', 'WEEKLY', or 'NONE'. To have New Relic calculate seasonality automatically, set to 'NEW_RELIC_CALCULATION' (default). To turn off seasonality completely, set to 'NONE'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#signal_seasonality | NrqlAlertCondition#signal_seasonality}

---

##### `SlideBy`<sup>Optional</sup> <a name="SlideBy" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.slideBy"></a>

```go
SlideBy *f64
```

- *Type:* *f64

The duration of overlapping time windows used to smooth the chart line, in seconds.

Must be a factor of `aggregation_window` and less than the aggregation window. If `aggregation_window` is less than or equal to 3600 seconds, it should be greater or equal to 30 seconds. If `aggregation_window` is greater than 3600 seconds but less than 7200 seconds, it should be greater or equal to `aggregation_window / 120`.  If `aggregation_window` is greater than 7200 seconds, it should be greater or equal to `aggregation_window / 24

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#slide_by | NrqlAlertCondition#slide_by}

---

##### `TargetEntity`<sup>Optional</sup> <a name="TargetEntity" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.targetEntity"></a>

```go
TargetEntity *string
```

- *Type:* *string

BETA PREVIEW: the `target_entity` field is in limited release and only enabled for preview on a per-account basis.

* The GUID of the entity explicitly targeted by the condition. Issues triggered by this condition will affect the health status of this entity instead of having the affected entity detected automatically

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#target_entity | NrqlAlertCondition#target_entity}

---

##### `Template`<sup>Optional</sup> <a name="Template" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.template"></a>

```go
Template NrqlAlertConditionTemplate
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate">NrqlAlertConditionTemplate</a>

template block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#template | NrqlAlertCondition#template}

---

##### `Term`<sup>Optional</sup> <a name="Term" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.term"></a>

```go
Term interface{}
```

- *Type:* interface{}

term block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#term | NrqlAlertCondition#term}

---

##### `Timeouts`<sup>Optional</sup> <a name="Timeouts" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.timeouts"></a>

```go
Timeouts NrqlAlertConditionTimeouts
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts">NrqlAlertConditionTimeouts</a>

timeouts block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#timeouts | NrqlAlertCondition#timeouts}

---

##### `TitleTemplate`<sup>Optional</sup> <a name="TitleTemplate" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.titleTemplate"></a>

```go
TitleTemplate *string
```

- *Type:* *string

This field allows you to create a custom title to be used when incidents are opened by the condition.

Setting this field will override the default title. Must be Handlebars format.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#title_template | NrqlAlertCondition#title_template}

---

##### `Type`<sup>Optional</sup> <a name="Type" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.type"></a>

```go
Type *string
```

- *Type:* *string

The type of NRQL alert condition to create. Valid values are: 'static', 'baseline', 'outlier'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#type | NrqlAlertCondition#type}

---

##### `ViolationTimeLimit`<sup>Optional</sup> <a name="ViolationTimeLimit" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.violationTimeLimit"></a>

```go
ViolationTimeLimit *string
```

- *Type:* *string

Sets a time limit, in hours, that will automatically force-close a long-lasting incident after the time limit you select.

Possible values are 'ONE_HOUR', 'TWO_HOURS', 'FOUR_HOURS', 'EIGHT_HOURS', 'TWELVE_HOURS', 'TWENTY_FOUR_HOURS', 'THIRTY_DAYS' (case insensitive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#violation_time_limit | NrqlAlertCondition#violation_time_limit}

---

##### `ViolationTimeLimitSeconds`<sup>Optional</sup> <a name="ViolationTimeLimitSeconds" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.violationTimeLimitSeconds"></a>

```go
ViolationTimeLimitSeconds *f64
```

- *Type:* *f64

Sets a time limit, in seconds, that will automatically force-close a long-lasting incident after the time limit you select.

Must be in the range of 300 to 2592000 (inclusive)

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#violation_time_limit_seconds | NrqlAlertCondition#violation_time_limit_seconds}

---

##### `Warning`<sup>Optional</sup> <a name="Warning" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionConfig.property.warning"></a>

```go
Warning NrqlAlertConditionWarning
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning">NrqlAlertConditionWarning</a>

warning block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#warning | NrqlAlertCondition#warning}

---

### NrqlAlertConditionCritical <a name="NrqlAlertConditionCritical" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionCritical {
	DisableEventCreation: interface{},
	DisableHealthStatusReporting: interface{},
	Duration: *f64,
	Operator: *string,
	Prediction: github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction,
	Threshold: *f64,
	ThresholdDuration: *f64,
	ThresholdGeneration: github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration,
	ThresholdOccurrences: *string,
	TimeFunction: *string,
	UserDefinedThreshold: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.disableEventCreation">DisableEventCreation</a></code> | <code>interface{}</code> | BETA PREVIEW: the `disable_event_creation` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.disableHealthStatusReporting">DisableHealthStatusReporting</a></code> | <code>interface{}</code> | Violations will not change system health status for this term. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.duration">Duration</a></code> | <code>*f64</code> | In minutes, must be in the range of 1 to 120 (inclusive). |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.operator">Operator</a></code> | <code>*string</code> | One of (above, above_or_equals, below, below_or_equals, equals, not_equals). Defaults to 'equals'. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.prediction">Prediction</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction">NrqlAlertConditionCriticalPrediction</a></code> | prediction block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.threshold">Threshold</a></code> | <code>*f64</code> | Required without a template. For baseline conditions must be in range [1, 1000]. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.thresholdDuration">ThresholdDuration</a></code> | <code>*f64</code> | The duration, in seconds, that the threshold must violate in order to create an incident. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.thresholdGeneration">ThresholdGeneration</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration">NrqlAlertConditionCriticalThresholdGeneration</a></code> | threshold_generation block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.thresholdOccurrences">ThresholdOccurrences</a></code> | <code>*string</code> | The criteria for how many data points must be in violation for the specified threshold duration. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.timeFunction">TimeFunction</a></code> | <code>*string</code> | Valid values are: 'all' or 'any'. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.userDefinedThreshold">UserDefinedThreshold</a></code> | <code>interface{}</code> | user_defined_threshold block. |

---

##### `DisableEventCreation`<sup>Optional</sup> <a name="DisableEventCreation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.disableEventCreation"></a>

```go
DisableEventCreation interface{}
```

- *Type:* interface{}

BETA PREVIEW: the `disable_event_creation` field is in limited release and only enabled for preview on a per-account basis.

When set to true, violations will not create events.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#disable_event_creation | NrqlAlertCondition#disable_event_creation}

---

##### `DisableHealthStatusReporting`<sup>Optional</sup> <a name="DisableHealthStatusReporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.disableHealthStatusReporting"></a>

```go
DisableHealthStatusReporting interface{}
```

- *Type:* interface{}

Violations will not change system health status for this term.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#disable_health_status_reporting | NrqlAlertCondition#disable_health_status_reporting}

---

##### `Duration`<sup>Optional</sup> <a name="Duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.duration"></a>

```go
Duration *f64
```

- *Type:* *f64

In minutes, must be in the range of 1 to 120 (inclusive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#duration | NrqlAlertCondition#duration}

---

##### `Operator`<sup>Optional</sup> <a name="Operator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.operator"></a>

```go
Operator *string
```

- *Type:* *string

One of (above, above_or_equals, below, below_or_equals, equals, not_equals). Defaults to 'equals'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#operator | NrqlAlertCondition#operator}

---

##### `Prediction`<sup>Optional</sup> <a name="Prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.prediction"></a>

```go
Prediction NrqlAlertConditionCriticalPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction">NrqlAlertConditionCriticalPrediction</a>

prediction block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#prediction | NrqlAlertCondition#prediction}

---

##### `Threshold`<sup>Optional</sup> <a name="Threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.threshold"></a>

```go
Threshold *f64
```

- *Type:* *f64

Required without a template. For baseline conditions must be in range [1, 1000].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold | NrqlAlertCondition#threshold}

---

##### `ThresholdDuration`<sup>Optional</sup> <a name="ThresholdDuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.thresholdDuration"></a>

```go
ThresholdDuration *f64
```

- *Type:* *f64

The duration, in seconds, that the threshold must violate in order to create an incident.

Value must be a multiple of the 'aggregation_window' (which has a default of 60 seconds). Value must be within 120-86400 seconds for baseline conditions, and within 60-86400 seconds for static conditions

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_duration | NrqlAlertCondition#threshold_duration}

---

##### `ThresholdGeneration`<sup>Optional</sup> <a name="ThresholdGeneration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.thresholdGeneration"></a>

```go
ThresholdGeneration NrqlAlertConditionCriticalThresholdGeneration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration">NrqlAlertConditionCriticalThresholdGeneration</a>

threshold_generation block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_generation | NrqlAlertCondition#threshold_generation}

---

##### `ThresholdOccurrences`<sup>Optional</sup> <a name="ThresholdOccurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.thresholdOccurrences"></a>

```go
ThresholdOccurrences *string
```

- *Type:* *string

The criteria for how many data points must be in violation for the specified threshold duration.

Valid values are: 'ALL' or 'AT_LEAST_ONCE' (case insensitive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_occurrences | NrqlAlertCondition#threshold_occurrences}

---

##### `TimeFunction`<sup>Optional</sup> <a name="TimeFunction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.timeFunction"></a>

```go
TimeFunction *string
```

- *Type:* *string

Valid values are: 'all' or 'any'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#time_function | NrqlAlertCondition#time_function}

---

##### `UserDefinedThreshold`<sup>Optional</sup> <a name="UserDefinedThreshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical.property.userDefinedThreshold"></a>

```go
UserDefinedThreshold interface{}
```

- *Type:* interface{}

user_defined_threshold block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#user_defined_threshold | NrqlAlertCondition#user_defined_threshold}

---

### NrqlAlertConditionCriticalPrediction <a name="NrqlAlertConditionCriticalPrediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionCriticalPrediction {
	PredictBy: *f64,
	PreferPredictionViolation: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction.property.predictBy">PredictBy</a></code> | <code>*f64</code> | BETA PREVIEW: the `predict_by` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction.property.preferPredictionViolation">PreferPredictionViolation</a></code> | <code>interface{}</code> | BETA PREVIEW: the `prefer_prediction_violation` field is in limited release and only enabled for preview on a per-account basis. |

---

##### `PredictBy`<sup>Optional</sup> <a name="PredictBy" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction.property.predictBy"></a>

```go
PredictBy *f64
```

- *Type:* *f64

BETA PREVIEW: the `predict_by` field is in limited release and only enabled for preview on a per-account basis.

* The duration, in seconds, that the prediction should look into the future.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#predict_by | NrqlAlertCondition#predict_by}

---

##### `PreferPredictionViolation`<sup>Optional</sup> <a name="PreferPredictionViolation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction.property.preferPredictionViolation"></a>

```go
PreferPredictionViolation interface{}
```

- *Type:* interface{}

BETA PREVIEW: the `prefer_prediction_violation` field is in limited release and only enabled for preview on a per-account basis.

* If a prediction incident is open when a term's static threshold is breached by the actual signal, default behavior is to close the prediction incident and open a static incident. Setting `prefer_prediction_violation` to `true` overrides this behavior leaving the prediction incident open and preventing a static incident from opening.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#prefer_prediction_violation | NrqlAlertCondition#prefer_prediction_violation}

---

### NrqlAlertConditionCriticalThresholdGeneration <a name="NrqlAlertConditionCriticalThresholdGeneration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionCriticalThresholdGeneration {
	MaxValue: *string,
	MinValue: *string,
	Multiplier: *string,
	ThresholdScope: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.property.maxValue">MaxValue</a></code> | <code>*string</code> | The highest threshold generation may produce. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.property.minValue">MinValue</a></code> | <code>*string</code> | The lowest threshold generation may produce. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.property.multiplier">Multiplier</a></code> | <code>*string</code> | Adjusts each generated threshold by a factor of 1.2 to the power of the multiplier. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.property.thresholdScope">ThresholdScope</a></code> | <code>*[]*string</code> | Attributes to group signals by, one threshold per group. Each must be a FACET attribute of the condition's query. |

---

##### `MaxValue`<sup>Optional</sup> <a name="MaxValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.property.maxValue"></a>

```go
MaxValue *string
```

- *Type:* *string

The highest threshold generation may produce.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#max_value | NrqlAlertCondition#max_value}

---

##### `MinValue`<sup>Optional</sup> <a name="MinValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.property.minValue"></a>

```go
MinValue *string
```

- *Type:* *string

The lowest threshold generation may produce.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#min_value | NrqlAlertCondition#min_value}

---

##### `Multiplier`<sup>Optional</sup> <a name="Multiplier" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.property.multiplier"></a>

```go
Multiplier *string
```

- *Type:* *string

Adjusts each generated threshold by a factor of 1.2 to the power of the multiplier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#multiplier | NrqlAlertCondition#multiplier}

---

##### `ThresholdScope`<sup>Optional</sup> <a name="ThresholdScope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration.property.thresholdScope"></a>

```go
ThresholdScope *[]*string
```

- *Type:* *[]*string

Attributes to group signals by, one threshold per group. Each must be a FACET attribute of the condition's query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_scope | NrqlAlertCondition#threshold_scope}

---

### NrqlAlertConditionCriticalUserDefinedThreshold <a name="NrqlAlertConditionCriticalUserDefinedThreshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionCriticalUserDefinedThreshold {
	Facet: interface{},
	Threshold: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold.property.facet">Facet</a></code> | <code>interface{}</code> | facet block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold.property.threshold">Threshold</a></code> | <code>*f64</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold \| NrqlAlertCondition#threshold}. |

---

##### `Facet`<sup>Required</sup> <a name="Facet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold.property.facet"></a>

```go
Facet interface{}
```

- *Type:* interface{}

facet block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#facet | NrqlAlertCondition#facet}

---

##### `Threshold`<sup>Required</sup> <a name="Threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThreshold.property.threshold"></a>

```go
Threshold *f64
```

- *Type:* *f64

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold | NrqlAlertCondition#threshold}.

---

### NrqlAlertConditionCriticalUserDefinedThresholdFacet <a name="NrqlAlertConditionCriticalUserDefinedThresholdFacet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet {
	Name: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet.property.name">Name</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#name \| NrqlAlertCondition#name}. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet.property.value">Value</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#value \| NrqlAlertCondition#value}. |

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet.property.name"></a>

```go
Name *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#name | NrqlAlertCondition#name}.

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacet.property.value"></a>

```go
Value *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#value | NrqlAlertCondition#value}.

---

### NrqlAlertConditionNrql <a name="NrqlAlertConditionNrql" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionNrql {
	Query: *string,
	DataAccountId: *f64,
	EvaluationOffset: *f64,
	SinceValue: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.property.query">Query</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#query \| NrqlAlertCondition#query}. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.property.dataAccountId">DataAccountId</a></code> | <code>*f64</code> | The New Relic account ID to use as the basis for the NRQL alert condition's `query`; |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.property.evaluationOffset">EvaluationOffset</a></code> | <code>*f64</code> | NRQL queries are evaluated in one-minute time windows. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.property.sinceValue">SinceValue</a></code> | <code>*string</code> | NRQL queries are evaluated in one-minute time windows. |

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.property.query"></a>

```go
Query *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#query | NrqlAlertCondition#query}.

---

##### `DataAccountId`<sup>Optional</sup> <a name="DataAccountId" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.property.dataAccountId"></a>

```go
DataAccountId *f64
```

- *Type:* *f64

The New Relic account ID to use as the basis for the NRQL alert condition's `query`;

will default to `account_id` if unspecified.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#data_account_id | NrqlAlertCondition#data_account_id}

---

##### `EvaluationOffset`<sup>Optional</sup> <a name="EvaluationOffset" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.property.evaluationOffset"></a>

```go
EvaluationOffset *f64
```

- *Type:* *f64

NRQL queries are evaluated in one-minute time windows.

The start time depends on the value you provide in the NRQL condition's `evaluation_offset`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#evaluation_offset | NrqlAlertCondition#evaluation_offset}

---

##### `SinceValue`<sup>Optional</sup> <a name="SinceValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql.property.sinceValue"></a>

```go
SinceValue *string
```

- *Type:* *string

NRQL queries are evaluated in one-minute time windows.

The start time depends on the value you provide in the NRQL condition's `since_value`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#since_value | NrqlAlertCondition#since_value}

---

### NrqlAlertConditionOutlierConfiguration <a name="NrqlAlertConditionOutlierConfiguration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionOutlierConfiguration {
	Dbscan: github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration.property.dbscan">Dbscan</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan">NrqlAlertConditionOutlierConfigurationDbscan</a></code> | dbscan block. |

---

##### `Dbscan`<sup>Required</sup> <a name="Dbscan" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration.property.dbscan"></a>

```go
Dbscan NrqlAlertConditionOutlierConfigurationDbscan
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan">NrqlAlertConditionOutlierConfigurationDbscan</a>

dbscan block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#dbscan | NrqlAlertCondition#dbscan}

---

### NrqlAlertConditionOutlierConfigurationDbscan <a name="NrqlAlertConditionOutlierConfigurationDbscan" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionOutlierConfigurationDbscan {
	Epsilon: *f64,
	MinimumPoints: *f64,
	EvaluationGroupFacet: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan.property.epsilon">Epsilon</a></code> | <code>*f64</code> | BETA PREVIEW: the `epsilon` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan.property.minimumPoints">MinimumPoints</a></code> | <code>*f64</code> | BETA PREVIEW: the `minimum_points` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan.property.evaluationGroupFacet">EvaluationGroupFacet</a></code> | <code>*string</code> | BETA PREVIEW: the `evaluation_group_facet` field is in limited release and only enabled for preview on a per-account basis. |

---

##### `Epsilon`<sup>Required</sup> <a name="Epsilon" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan.property.epsilon"></a>

```go
Epsilon *f64
```

- *Type:* *f64

BETA PREVIEW: the `epsilon` field is in limited release and only enabled for preview on a per-account basis.

* Radius (distance threshold) for DBSCAN in the units of the query result. Smaller values tighten clusters; larger values broaden them. Must be > 0.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#epsilon | NrqlAlertCondition#epsilon}

---

##### `MinimumPoints`<sup>Required</sup> <a name="MinimumPoints" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan.property.minimumPoints"></a>

```go
MinimumPoints *f64
```

- *Type:* *f64

BETA PREVIEW: the `minimum_points` field is in limited release and only enabled for preview on a per-account basis.

* Minimum number of neighboring points needed to form a cluster. Must be >= 1.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#minimum_points | NrqlAlertCondition#minimum_points}

---

##### `EvaluationGroupFacet`<sup>Optional</sup> <a name="EvaluationGroupFacet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan.property.evaluationGroupFacet"></a>

```go
EvaluationGroupFacet *string
```

- *Type:* *string

BETA PREVIEW: the `evaluation_group_facet` field is in limited release and only enabled for preview on a per-account basis.

* Optional NRQL facet attribute used to segment data into groups (e.g. `host`, `region`) before running outlier detection. Omit to evaluate all results together.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#evaluation_group_facet | NrqlAlertCondition#evaluation_group_facet}

---

### NrqlAlertConditionTemplate <a name="NrqlAlertConditionTemplate" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionTemplate {
	Id: *string,
	Version: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate.property.id">Id</a></code> | <code>*string</code> | The template's id. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate.property.version">Version</a></code> | <code>*f64</code> | The template revision. Changing it replaces the condition. |

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate.property.id"></a>

```go
Id *string
```

- *Type:* *string

The template's id.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#id | NrqlAlertCondition#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate.property.version"></a>

```go
Version *f64
```

- *Type:* *f64

The template revision. Changing it replaces the condition.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#version | NrqlAlertCondition#version}

---

### NrqlAlertConditionTerm <a name="NrqlAlertConditionTerm" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionTerm {
	Threshold: *f64,
	DisableEventCreation: interface{},
	DisableHealthStatusReporting: interface{},
	Duration: *f64,
	Operator: *string,
	Prediction: github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17.nrqlAlertCondition.NrqlAlertConditionTermPrediction,
	Priority: *string,
	ThresholdDuration: *f64,
	ThresholdOccurrences: *string,
	TimeFunction: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.threshold">Threshold</a></code> | <code>*f64</code> | Required without a template. For baseline conditions must be in range [1, 1000]. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.disableEventCreation">DisableEventCreation</a></code> | <code>interface{}</code> | BETA PREVIEW: the `disable_event_creation` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.disableHealthStatusReporting">DisableHealthStatusReporting</a></code> | <code>interface{}</code> | Violations will not change system health status for this term. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.duration">Duration</a></code> | <code>*f64</code> | In minutes, must be in the range of 1 to 120 (inclusive). |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.operator">Operator</a></code> | <code>*string</code> | One of (above, above_or_equals, below, below_or_equals, equals, not_equals). Defaults to 'equals'. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.prediction">Prediction</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction">NrqlAlertConditionTermPrediction</a></code> | prediction block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.priority">Priority</a></code> | <code>*string</code> | One of (critical, warning). Defaults to 'critical'. At least one condition term must have priority set to 'critical'. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.thresholdDuration">ThresholdDuration</a></code> | <code>*f64</code> | The duration, in seconds, that the threshold must violate in order to create an incident. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.thresholdOccurrences">ThresholdOccurrences</a></code> | <code>*string</code> | The criteria for how many data points must be in violation for the specified threshold duration. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.timeFunction">TimeFunction</a></code> | <code>*string</code> | Valid values are: 'all' or 'any'. |

---

##### `Threshold`<sup>Required</sup> <a name="Threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.threshold"></a>

```go
Threshold *f64
```

- *Type:* *f64

Required without a template. For baseline conditions must be in range [1, 1000].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold | NrqlAlertCondition#threshold}

---

##### `DisableEventCreation`<sup>Optional</sup> <a name="DisableEventCreation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.disableEventCreation"></a>

```go
DisableEventCreation interface{}
```

- *Type:* interface{}

BETA PREVIEW: the `disable_event_creation` field is in limited release and only enabled for preview on a per-account basis.

When set to true, violations will not create events.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#disable_event_creation | NrqlAlertCondition#disable_event_creation}

---

##### `DisableHealthStatusReporting`<sup>Optional</sup> <a name="DisableHealthStatusReporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.disableHealthStatusReporting"></a>

```go
DisableHealthStatusReporting interface{}
```

- *Type:* interface{}

Violations will not change system health status for this term.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#disable_health_status_reporting | NrqlAlertCondition#disable_health_status_reporting}

---

##### `Duration`<sup>Optional</sup> <a name="Duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.duration"></a>

```go
Duration *f64
```

- *Type:* *f64

In minutes, must be in the range of 1 to 120 (inclusive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#duration | NrqlAlertCondition#duration}

---

##### `Operator`<sup>Optional</sup> <a name="Operator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.operator"></a>

```go
Operator *string
```

- *Type:* *string

One of (above, above_or_equals, below, below_or_equals, equals, not_equals). Defaults to 'equals'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#operator | NrqlAlertCondition#operator}

---

##### `Prediction`<sup>Optional</sup> <a name="Prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.prediction"></a>

```go
Prediction NrqlAlertConditionTermPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction">NrqlAlertConditionTermPrediction</a>

prediction block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#prediction | NrqlAlertCondition#prediction}

---

##### `Priority`<sup>Optional</sup> <a name="Priority" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.priority"></a>

```go
Priority *string
```

- *Type:* *string

One of (critical, warning). Defaults to 'critical'. At least one condition term must have priority set to 'critical'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#priority | NrqlAlertCondition#priority}

---

##### `ThresholdDuration`<sup>Optional</sup> <a name="ThresholdDuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.thresholdDuration"></a>

```go
ThresholdDuration *f64
```

- *Type:* *f64

The duration, in seconds, that the threshold must violate in order to create an incident.

Value must be a multiple of the 'aggregation_window' (which has a default of 60 seconds). Value must be within 120-86400 seconds for baseline conditions, and within 60-86400 seconds for static conditions

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_duration | NrqlAlertCondition#threshold_duration}

---

##### `ThresholdOccurrences`<sup>Optional</sup> <a name="ThresholdOccurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.thresholdOccurrences"></a>

```go
ThresholdOccurrences *string
```

- *Type:* *string

The criteria for how many data points must be in violation for the specified threshold duration.

Valid values are: 'ALL' or 'AT_LEAST_ONCE' (case insensitive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_occurrences | NrqlAlertCondition#threshold_occurrences}

---

##### `TimeFunction`<sup>Optional</sup> <a name="TimeFunction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTerm.property.timeFunction"></a>

```go
TimeFunction *string
```

- *Type:* *string

Valid values are: 'all' or 'any'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#time_function | NrqlAlertCondition#time_function}

---

### NrqlAlertConditionTermPrediction <a name="NrqlAlertConditionTermPrediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionTermPrediction {
	PredictBy: *f64,
	PreferPredictionViolation: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction.property.predictBy">PredictBy</a></code> | <code>*f64</code> | BETA PREVIEW: the `predict_by` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction.property.preferPredictionViolation">PreferPredictionViolation</a></code> | <code>interface{}</code> | BETA PREVIEW: the `prefer_prediction_violation` field is in limited release and only enabled for preview on a per-account basis. |

---

##### `PredictBy`<sup>Optional</sup> <a name="PredictBy" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction.property.predictBy"></a>

```go
PredictBy *f64
```

- *Type:* *f64

BETA PREVIEW: the `predict_by` field is in limited release and only enabled for preview on a per-account basis.

* The duration, in seconds, that the prediction should look into the future.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#predict_by | NrqlAlertCondition#predict_by}

---

##### `PreferPredictionViolation`<sup>Optional</sup> <a name="PreferPredictionViolation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction.property.preferPredictionViolation"></a>

```go
PreferPredictionViolation interface{}
```

- *Type:* interface{}

BETA PREVIEW: the `prefer_prediction_violation` field is in limited release and only enabled for preview on a per-account basis.

* If a prediction incident is open when a term's static threshold is breached by the actual signal, default behavior is to close the prediction incident and open a static incident. Setting `prefer_prediction_violation` to `true` overrides this behavior leaving the prediction incident open and preventing a static incident from opening.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#prefer_prediction_violation | NrqlAlertCondition#prefer_prediction_violation}

---

### NrqlAlertConditionTimeouts <a name="NrqlAlertConditionTimeouts" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionTimeouts {
	Create: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts.property.create">Create</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#create \| NrqlAlertCondition#create}. |

---

##### `Create`<sup>Optional</sup> <a name="Create" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeouts.property.create"></a>

```go
Create *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#create | NrqlAlertCondition#create}.

---

### NrqlAlertConditionWarning <a name="NrqlAlertConditionWarning" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionWarning {
	DisableEventCreation: interface{},
	DisableHealthStatusReporting: interface{},
	Duration: *f64,
	Operator: *string,
	Prediction: github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17.nrqlAlertCondition.NrqlAlertConditionWarningPrediction,
	Threshold: *f64,
	ThresholdDuration: *f64,
	ThresholdGeneration: github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration,
	ThresholdOccurrences: *string,
	TimeFunction: *string,
	UserDefinedThreshold: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.disableEventCreation">DisableEventCreation</a></code> | <code>interface{}</code> | BETA PREVIEW: the `disable_event_creation` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.disableHealthStatusReporting">DisableHealthStatusReporting</a></code> | <code>interface{}</code> | Violations will not change system health status for this term. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.duration">Duration</a></code> | <code>*f64</code> | In minutes, must be in the range of 1 to 120 (inclusive). |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.operator">Operator</a></code> | <code>*string</code> | One of (above, above_or_equals, below, below_or_equals, equals, not_equals). Defaults to 'equals'. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.prediction">Prediction</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction">NrqlAlertConditionWarningPrediction</a></code> | prediction block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.threshold">Threshold</a></code> | <code>*f64</code> | Required without a template. For baseline conditions must be in range [1, 1000]. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.thresholdDuration">ThresholdDuration</a></code> | <code>*f64</code> | The duration, in seconds, that the threshold must violate in order to create an incident. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.thresholdGeneration">ThresholdGeneration</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration">NrqlAlertConditionWarningThresholdGeneration</a></code> | threshold_generation block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.thresholdOccurrences">ThresholdOccurrences</a></code> | <code>*string</code> | The criteria for how many data points must be in violation for the specified threshold duration. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.timeFunction">TimeFunction</a></code> | <code>*string</code> | Valid values are: 'all' or 'any'. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.userDefinedThreshold">UserDefinedThreshold</a></code> | <code>interface{}</code> | user_defined_threshold block. |

---

##### `DisableEventCreation`<sup>Optional</sup> <a name="DisableEventCreation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.disableEventCreation"></a>

```go
DisableEventCreation interface{}
```

- *Type:* interface{}

BETA PREVIEW: the `disable_event_creation` field is in limited release and only enabled for preview on a per-account basis.

When set to true, violations will not create events.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#disable_event_creation | NrqlAlertCondition#disable_event_creation}

---

##### `DisableHealthStatusReporting`<sup>Optional</sup> <a name="DisableHealthStatusReporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.disableHealthStatusReporting"></a>

```go
DisableHealthStatusReporting interface{}
```

- *Type:* interface{}

Violations will not change system health status for this term.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#disable_health_status_reporting | NrqlAlertCondition#disable_health_status_reporting}

---

##### `Duration`<sup>Optional</sup> <a name="Duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.duration"></a>

```go
Duration *f64
```

- *Type:* *f64

In minutes, must be in the range of 1 to 120 (inclusive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#duration | NrqlAlertCondition#duration}

---

##### `Operator`<sup>Optional</sup> <a name="Operator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.operator"></a>

```go
Operator *string
```

- *Type:* *string

One of (above, above_or_equals, below, below_or_equals, equals, not_equals). Defaults to 'equals'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#operator | NrqlAlertCondition#operator}

---

##### `Prediction`<sup>Optional</sup> <a name="Prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.prediction"></a>

```go
Prediction NrqlAlertConditionWarningPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction">NrqlAlertConditionWarningPrediction</a>

prediction block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#prediction | NrqlAlertCondition#prediction}

---

##### `Threshold`<sup>Optional</sup> <a name="Threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.threshold"></a>

```go
Threshold *f64
```

- *Type:* *f64

Required without a template. For baseline conditions must be in range [1, 1000].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold | NrqlAlertCondition#threshold}

---

##### `ThresholdDuration`<sup>Optional</sup> <a name="ThresholdDuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.thresholdDuration"></a>

```go
ThresholdDuration *f64
```

- *Type:* *f64

The duration, in seconds, that the threshold must violate in order to create an incident.

Value must be a multiple of the 'aggregation_window' (which has a default of 60 seconds). Value must be within 120-86400 seconds for baseline conditions, and within 60-86400 seconds for static conditions

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_duration | NrqlAlertCondition#threshold_duration}

---

##### `ThresholdGeneration`<sup>Optional</sup> <a name="ThresholdGeneration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.thresholdGeneration"></a>

```go
ThresholdGeneration NrqlAlertConditionWarningThresholdGeneration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration">NrqlAlertConditionWarningThresholdGeneration</a>

threshold_generation block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_generation | NrqlAlertCondition#threshold_generation}

---

##### `ThresholdOccurrences`<sup>Optional</sup> <a name="ThresholdOccurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.thresholdOccurrences"></a>

```go
ThresholdOccurrences *string
```

- *Type:* *string

The criteria for how many data points must be in violation for the specified threshold duration.

Valid values are: 'ALL' or 'AT_LEAST_ONCE' (case insensitive).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_occurrences | NrqlAlertCondition#threshold_occurrences}

---

##### `TimeFunction`<sup>Optional</sup> <a name="TimeFunction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.timeFunction"></a>

```go
TimeFunction *string
```

- *Type:* *string

Valid values are: 'all' or 'any'.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#time_function | NrqlAlertCondition#time_function}

---

##### `UserDefinedThreshold`<sup>Optional</sup> <a name="UserDefinedThreshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning.property.userDefinedThreshold"></a>

```go
UserDefinedThreshold interface{}
```

- *Type:* interface{}

user_defined_threshold block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#user_defined_threshold | NrqlAlertCondition#user_defined_threshold}

---

### NrqlAlertConditionWarningPrediction <a name="NrqlAlertConditionWarningPrediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionWarningPrediction {
	PredictBy: *f64,
	PreferPredictionViolation: interface{},
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction.property.predictBy">PredictBy</a></code> | <code>*f64</code> | BETA PREVIEW: the `predict_by` field is in limited release and only enabled for preview on a per-account basis. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction.property.preferPredictionViolation">PreferPredictionViolation</a></code> | <code>interface{}</code> | BETA PREVIEW: the `prefer_prediction_violation` field is in limited release and only enabled for preview on a per-account basis. |

---

##### `PredictBy`<sup>Optional</sup> <a name="PredictBy" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction.property.predictBy"></a>

```go
PredictBy *f64
```

- *Type:* *f64

BETA PREVIEW: the `predict_by` field is in limited release and only enabled for preview on a per-account basis.

* The duration, in seconds, that the prediction should look into the future.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#predict_by | NrqlAlertCondition#predict_by}

---

##### `PreferPredictionViolation`<sup>Optional</sup> <a name="PreferPredictionViolation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction.property.preferPredictionViolation"></a>

```go
PreferPredictionViolation interface{}
```

- *Type:* interface{}

BETA PREVIEW: the `prefer_prediction_violation` field is in limited release and only enabled for preview on a per-account basis.

* If a prediction incident is open when a term's static threshold is breached by the actual signal, default behavior is to close the prediction incident and open a static incident. Setting `prefer_prediction_violation` to `true` overrides this behavior leaving the prediction incident open and preventing a static incident from opening.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#prefer_prediction_violation | NrqlAlertCondition#prefer_prediction_violation}

---

### NrqlAlertConditionWarningThresholdGeneration <a name="NrqlAlertConditionWarningThresholdGeneration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionWarningThresholdGeneration {
	MaxValue: *string,
	MinValue: *string,
	Multiplier: *string,
	ThresholdScope: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.property.maxValue">MaxValue</a></code> | <code>*string</code> | The highest threshold generation may produce. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.property.minValue">MinValue</a></code> | <code>*string</code> | The lowest threshold generation may produce. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.property.multiplier">Multiplier</a></code> | <code>*string</code> | Adjusts each generated threshold by a factor of 1.2 to the power of the multiplier. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.property.thresholdScope">ThresholdScope</a></code> | <code>*[]*string</code> | Attributes to group signals by, one threshold per group. Each must be a FACET attribute of the condition's query. |

---

##### `MaxValue`<sup>Optional</sup> <a name="MaxValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.property.maxValue"></a>

```go
MaxValue *string
```

- *Type:* *string

The highest threshold generation may produce.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#max_value | NrqlAlertCondition#max_value}

---

##### `MinValue`<sup>Optional</sup> <a name="MinValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.property.minValue"></a>

```go
MinValue *string
```

- *Type:* *string

The lowest threshold generation may produce.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#min_value | NrqlAlertCondition#min_value}

---

##### `Multiplier`<sup>Optional</sup> <a name="Multiplier" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.property.multiplier"></a>

```go
Multiplier *string
```

- *Type:* *string

Adjusts each generated threshold by a factor of 1.2 to the power of the multiplier.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#multiplier | NrqlAlertCondition#multiplier}

---

##### `ThresholdScope`<sup>Optional</sup> <a name="ThresholdScope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration.property.thresholdScope"></a>

```go
ThresholdScope *[]*string
```

- *Type:* *[]*string

Attributes to group signals by, one threshold per group. Each must be a FACET attribute of the condition's query.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold_scope | NrqlAlertCondition#threshold_scope}

---

### NrqlAlertConditionWarningUserDefinedThreshold <a name="NrqlAlertConditionWarningUserDefinedThreshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionWarningUserDefinedThreshold {
	Facet: interface{},
	Threshold: *f64,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold.property.facet">Facet</a></code> | <code>interface{}</code> | facet block. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold.property.threshold">Threshold</a></code> | <code>*f64</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold \| NrqlAlertCondition#threshold}. |

---

##### `Facet`<sup>Required</sup> <a name="Facet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold.property.facet"></a>

```go
Facet interface{}
```

- *Type:* interface{}

facet block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#facet | NrqlAlertCondition#facet}

---

##### `Threshold`<sup>Required</sup> <a name="Threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThreshold.property.threshold"></a>

```go
Threshold *f64
```

- *Type:* *f64

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#threshold | NrqlAlertCondition#threshold}.

---

### NrqlAlertConditionWarningUserDefinedThresholdFacet <a name="NrqlAlertConditionWarningUserDefinedThresholdFacet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

&nrqlalertcondition.NrqlAlertConditionWarningUserDefinedThresholdFacet {
	Name: *string,
	Value: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet.property.name">Name</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#name \| NrqlAlertCondition#name}. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet.property.value">Value</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#value \| NrqlAlertCondition#value}. |

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet.property.name"></a>

```go
Name *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#name | NrqlAlertCondition#name}.

---

##### `Value`<sup>Optional</sup> <a name="Value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacet.property.value"></a>

```go
Value *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/resources/nrql_alert_condition#value | NrqlAlertCondition#value}.

---

## Classes <a name="Classes" id="Classes"></a>

### NrqlAlertConditionCriticalOutputReference <a name="NrqlAlertConditionCriticalOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionCriticalOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) NrqlAlertConditionCriticalOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putPrediction">PutPrediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putThresholdGeneration">PutThresholdGeneration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putUserDefinedThreshold">PutUserDefinedThreshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetDisableEventCreation">ResetDisableEventCreation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetDisableHealthStatusReporting">ResetDisableHealthStatusReporting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetDuration">ResetDuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetOperator">ResetOperator</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetPrediction">ResetPrediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetThreshold">ResetThreshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetThresholdDuration">ResetThresholdDuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetThresholdGeneration">ResetThresholdGeneration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetThresholdOccurrences">ResetThresholdOccurrences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetTimeFunction">ResetTimeFunction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetUserDefinedThreshold">ResetUserDefinedThreshold</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutPrediction` <a name="PutPrediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putPrediction"></a>

```go
func PutPrediction(value NrqlAlertConditionCriticalPrediction)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putPrediction.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction">NrqlAlertConditionCriticalPrediction</a>

---

##### `PutThresholdGeneration` <a name="PutThresholdGeneration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putThresholdGeneration"></a>

```go
func PutThresholdGeneration(value NrqlAlertConditionCriticalThresholdGeneration)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putThresholdGeneration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration">NrqlAlertConditionCriticalThresholdGeneration</a>

---

##### `PutUserDefinedThreshold` <a name="PutUserDefinedThreshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putUserDefinedThreshold"></a>

```go
func PutUserDefinedThreshold(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.putUserDefinedThreshold.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetDisableEventCreation` <a name="ResetDisableEventCreation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetDisableEventCreation"></a>

```go
func ResetDisableEventCreation()
```

##### `ResetDisableHealthStatusReporting` <a name="ResetDisableHealthStatusReporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetDisableHealthStatusReporting"></a>

```go
func ResetDisableHealthStatusReporting()
```

##### `ResetDuration` <a name="ResetDuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetDuration"></a>

```go
func ResetDuration()
```

##### `ResetOperator` <a name="ResetOperator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetOperator"></a>

```go
func ResetOperator()
```

##### `ResetPrediction` <a name="ResetPrediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetPrediction"></a>

```go
func ResetPrediction()
```

##### `ResetThreshold` <a name="ResetThreshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetThreshold"></a>

```go
func ResetThreshold()
```

##### `ResetThresholdDuration` <a name="ResetThresholdDuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetThresholdDuration"></a>

```go
func ResetThresholdDuration()
```

##### `ResetThresholdGeneration` <a name="ResetThresholdGeneration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetThresholdGeneration"></a>

```go
func ResetThresholdGeneration()
```

##### `ResetThresholdOccurrences` <a name="ResetThresholdOccurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetThresholdOccurrences"></a>

```go
func ResetThresholdOccurrences()
```

##### `ResetTimeFunction` <a name="ResetTimeFunction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetTimeFunction"></a>

```go
func ResetTimeFunction()
```

##### `ResetUserDefinedThreshold` <a name="ResetUserDefinedThreshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.resetUserDefinedThreshold"></a>

```go
func ResetUserDefinedThreshold()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.prediction">Prediction</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference">NrqlAlertConditionCriticalPredictionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdGeneration">ThresholdGeneration</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference">NrqlAlertConditionCriticalThresholdGenerationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.userDefinedThreshold">UserDefinedThreshold</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList">NrqlAlertConditionCriticalUserDefinedThresholdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.disableEventCreationInput">DisableEventCreationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.disableHealthStatusReportingInput">DisableHealthStatusReportingInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.durationInput">DurationInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.operatorInput">OperatorInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.predictionInput">PredictionInput</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction">NrqlAlertConditionCriticalPrediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdDurationInput">ThresholdDurationInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdGenerationInput">ThresholdGenerationInput</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration">NrqlAlertConditionCriticalThresholdGeneration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdInput">ThresholdInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdOccurrencesInput">ThresholdOccurrencesInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.timeFunctionInput">TimeFunctionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.userDefinedThresholdInput">UserDefinedThresholdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.disableEventCreation">DisableEventCreation</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.disableHealthStatusReporting">DisableHealthStatusReporting</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.duration">Duration</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.operator">Operator</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.threshold">Threshold</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdDuration">ThresholdDuration</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdOccurrences">ThresholdOccurrences</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.timeFunction">TimeFunction</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical">NrqlAlertConditionCritical</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Prediction`<sup>Required</sup> <a name="Prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.prediction"></a>

```go
func Prediction() NrqlAlertConditionCriticalPredictionOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference">NrqlAlertConditionCriticalPredictionOutputReference</a>

---

##### `ThresholdGeneration`<sup>Required</sup> <a name="ThresholdGeneration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdGeneration"></a>

```go
func ThresholdGeneration() NrqlAlertConditionCriticalThresholdGenerationOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference">NrqlAlertConditionCriticalThresholdGenerationOutputReference</a>

---

##### `UserDefinedThreshold`<sup>Required</sup> <a name="UserDefinedThreshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.userDefinedThreshold"></a>

```go
func UserDefinedThreshold() NrqlAlertConditionCriticalUserDefinedThresholdList
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList">NrqlAlertConditionCriticalUserDefinedThresholdList</a>

---

##### `DisableEventCreationInput`<sup>Optional</sup> <a name="DisableEventCreationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.disableEventCreationInput"></a>

```go
func DisableEventCreationInput() interface{}
```

- *Type:* interface{}

---

##### `DisableHealthStatusReportingInput`<sup>Optional</sup> <a name="DisableHealthStatusReportingInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.disableHealthStatusReportingInput"></a>

```go
func DisableHealthStatusReportingInput() interface{}
```

- *Type:* interface{}

---

##### `DurationInput`<sup>Optional</sup> <a name="DurationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.durationInput"></a>

```go
func DurationInput() *f64
```

- *Type:* *f64

---

##### `OperatorInput`<sup>Optional</sup> <a name="OperatorInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.operatorInput"></a>

```go
func OperatorInput() *string
```

- *Type:* *string

---

##### `PredictionInput`<sup>Optional</sup> <a name="PredictionInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.predictionInput"></a>

```go
func PredictionInput() NrqlAlertConditionCriticalPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction">NrqlAlertConditionCriticalPrediction</a>

---

##### `ThresholdDurationInput`<sup>Optional</sup> <a name="ThresholdDurationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdDurationInput"></a>

```go
func ThresholdDurationInput() *f64
```

- *Type:* *f64

---

##### `ThresholdGenerationInput`<sup>Optional</sup> <a name="ThresholdGenerationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdGenerationInput"></a>

```go
func ThresholdGenerationInput() NrqlAlertConditionCriticalThresholdGeneration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration">NrqlAlertConditionCriticalThresholdGeneration</a>

---

##### `ThresholdInput`<sup>Optional</sup> <a name="ThresholdInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdInput"></a>

```go
func ThresholdInput() *f64
```

- *Type:* *f64

---

##### `ThresholdOccurrencesInput`<sup>Optional</sup> <a name="ThresholdOccurrencesInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdOccurrencesInput"></a>

```go
func ThresholdOccurrencesInput() *string
```

- *Type:* *string

---

##### `TimeFunctionInput`<sup>Optional</sup> <a name="TimeFunctionInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.timeFunctionInput"></a>

```go
func TimeFunctionInput() *string
```

- *Type:* *string

---

##### `UserDefinedThresholdInput`<sup>Optional</sup> <a name="UserDefinedThresholdInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.userDefinedThresholdInput"></a>

```go
func UserDefinedThresholdInput() interface{}
```

- *Type:* interface{}

---

##### `DisableEventCreation`<sup>Required</sup> <a name="DisableEventCreation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.disableEventCreation"></a>

```go
func DisableEventCreation() interface{}
```

- *Type:* interface{}

---

##### `DisableHealthStatusReporting`<sup>Required</sup> <a name="DisableHealthStatusReporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.disableHealthStatusReporting"></a>

```go
func DisableHealthStatusReporting() interface{}
```

- *Type:* interface{}

---

##### `Duration`<sup>Required</sup> <a name="Duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.duration"></a>

```go
func Duration() *f64
```

- *Type:* *f64

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.operator"></a>

```go
func Operator() *string
```

- *Type:* *string

---

##### `Threshold`<sup>Required</sup> <a name="Threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.threshold"></a>

```go
func Threshold() *f64
```

- *Type:* *f64

---

##### `ThresholdDuration`<sup>Required</sup> <a name="ThresholdDuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdDuration"></a>

```go
func ThresholdDuration() *f64
```

- *Type:* *f64

---

##### `ThresholdOccurrences`<sup>Required</sup> <a name="ThresholdOccurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.thresholdOccurrences"></a>

```go
func ThresholdOccurrences() *string
```

- *Type:* *string

---

##### `TimeFunction`<sup>Required</sup> <a name="TimeFunction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.timeFunction"></a>

```go
func TimeFunction() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalOutputReference.property.internalValue"></a>

```go
func InternalValue() NrqlAlertConditionCritical
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCritical">NrqlAlertConditionCritical</a>

---


### NrqlAlertConditionCriticalPredictionOutputReference <a name="NrqlAlertConditionCriticalPredictionOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionCriticalPredictionOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) NrqlAlertConditionCriticalPredictionOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.resetPredictBy">ResetPredictBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.resetPreferPredictionViolation">ResetPreferPredictionViolation</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetPredictBy` <a name="ResetPredictBy" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.resetPredictBy"></a>

```go
func ResetPredictBy()
```

##### `ResetPreferPredictionViolation` <a name="ResetPreferPredictionViolation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.resetPreferPredictionViolation"></a>

```go
func ResetPreferPredictionViolation()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.predictByInput">PredictByInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.preferPredictionViolationInput">PreferPredictionViolationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.predictBy">PredictBy</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.preferPredictionViolation">PreferPredictionViolation</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction">NrqlAlertConditionCriticalPrediction</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `PredictByInput`<sup>Optional</sup> <a name="PredictByInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.predictByInput"></a>

```go
func PredictByInput() *f64
```

- *Type:* *f64

---

##### `PreferPredictionViolationInput`<sup>Optional</sup> <a name="PreferPredictionViolationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.preferPredictionViolationInput"></a>

```go
func PreferPredictionViolationInput() interface{}
```

- *Type:* interface{}

---

##### `PredictBy`<sup>Required</sup> <a name="PredictBy" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.predictBy"></a>

```go
func PredictBy() *f64
```

- *Type:* *f64

---

##### `PreferPredictionViolation`<sup>Required</sup> <a name="PreferPredictionViolation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.preferPredictionViolation"></a>

```go
func PreferPredictionViolation() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPredictionOutputReference.property.internalValue"></a>

```go
func InternalValue() NrqlAlertConditionCriticalPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalPrediction">NrqlAlertConditionCriticalPrediction</a>

---


### NrqlAlertConditionCriticalThresholdGenerationOutputReference <a name="NrqlAlertConditionCriticalThresholdGenerationOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionCriticalThresholdGenerationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) NrqlAlertConditionCriticalThresholdGenerationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resetMaxValue">ResetMaxValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resetMinValue">ResetMinValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resetMultiplier">ResetMultiplier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resetThresholdScope">ResetThresholdScope</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetMaxValue` <a name="ResetMaxValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resetMaxValue"></a>

```go
func ResetMaxValue()
```

##### `ResetMinValue` <a name="ResetMinValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resetMinValue"></a>

```go
func ResetMinValue()
```

##### `ResetMultiplier` <a name="ResetMultiplier" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resetMultiplier"></a>

```go
func ResetMultiplier()
```

##### `ResetThresholdScope` <a name="ResetThresholdScope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.resetThresholdScope"></a>

```go
func ResetThresholdScope()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.maxValueInput">MaxValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.minValueInput">MinValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.multiplierInput">MultiplierInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.thresholdScopeInput">ThresholdScopeInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.maxValue">MaxValue</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.minValue">MinValue</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.multiplier">Multiplier</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.thresholdScope">ThresholdScope</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration">NrqlAlertConditionCriticalThresholdGeneration</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `MaxValueInput`<sup>Optional</sup> <a name="MaxValueInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.maxValueInput"></a>

```go
func MaxValueInput() *string
```

- *Type:* *string

---

##### `MinValueInput`<sup>Optional</sup> <a name="MinValueInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.minValueInput"></a>

```go
func MinValueInput() *string
```

- *Type:* *string

---

##### `MultiplierInput`<sup>Optional</sup> <a name="MultiplierInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.multiplierInput"></a>

```go
func MultiplierInput() *string
```

- *Type:* *string

---

##### `ThresholdScopeInput`<sup>Optional</sup> <a name="ThresholdScopeInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.thresholdScopeInput"></a>

```go
func ThresholdScopeInput() *[]*string
```

- *Type:* *[]*string

---

##### `MaxValue`<sup>Required</sup> <a name="MaxValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.maxValue"></a>

```go
func MaxValue() *string
```

- *Type:* *string

---

##### `MinValue`<sup>Required</sup> <a name="MinValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.minValue"></a>

```go
func MinValue() *string
```

- *Type:* *string

---

##### `Multiplier`<sup>Required</sup> <a name="Multiplier" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.multiplier"></a>

```go
func Multiplier() *string
```

- *Type:* *string

---

##### `ThresholdScope`<sup>Required</sup> <a name="ThresholdScope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.thresholdScope"></a>

```go
func ThresholdScope() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGenerationOutputReference.property.internalValue"></a>

```go
func InternalValue() NrqlAlertConditionCriticalThresholdGeneration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalThresholdGeneration">NrqlAlertConditionCriticalThresholdGeneration</a>

---


### NrqlAlertConditionCriticalUserDefinedThresholdFacetList <a name="NrqlAlertConditionCriticalUserDefinedThresholdFacetList" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionCriticalUserDefinedThresholdFacetList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) NrqlAlertConditionCriticalUserDefinedThresholdFacetList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.get"></a>

```go
func Get(index *f64) NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference <a name="NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### NrqlAlertConditionCriticalUserDefinedThresholdList <a name="NrqlAlertConditionCriticalUserDefinedThresholdList" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionCriticalUserDefinedThresholdList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) NrqlAlertConditionCriticalUserDefinedThresholdList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.get"></a>

```go
func Get(index *f64) NrqlAlertConditionCriticalUserDefinedThresholdOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### NrqlAlertConditionCriticalUserDefinedThresholdOutputReference <a name="NrqlAlertConditionCriticalUserDefinedThresholdOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionCriticalUserDefinedThresholdOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) NrqlAlertConditionCriticalUserDefinedThresholdOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.putFacet">PutFacet</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutFacet` <a name="PutFacet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.putFacet"></a>

```go
func PutFacet(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.putFacet.parameter.value"></a>

- *Type:* interface{}

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.facet">Facet</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList">NrqlAlertConditionCriticalUserDefinedThresholdFacetList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.facetInput">FacetInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.thresholdInput">ThresholdInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.threshold">Threshold</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Facet`<sup>Required</sup> <a name="Facet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.facet"></a>

```go
func Facet() NrqlAlertConditionCriticalUserDefinedThresholdFacetList
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdFacetList">NrqlAlertConditionCriticalUserDefinedThresholdFacetList</a>

---

##### `FacetInput`<sup>Optional</sup> <a name="FacetInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.facetInput"></a>

```go
func FacetInput() interface{}
```

- *Type:* interface{}

---

##### `ThresholdInput`<sup>Optional</sup> <a name="ThresholdInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.thresholdInput"></a>

```go
func ThresholdInput() *f64
```

- *Type:* *f64

---

##### `Threshold`<sup>Required</sup> <a name="Threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.threshold"></a>

```go
func Threshold() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionCriticalUserDefinedThresholdOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### NrqlAlertConditionNrqlOutputReference <a name="NrqlAlertConditionNrqlOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionNrqlOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) NrqlAlertConditionNrqlOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resetDataAccountId">ResetDataAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resetEvaluationOffset">ResetEvaluationOffset</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resetSinceValue">ResetSinceValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetDataAccountId` <a name="ResetDataAccountId" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resetDataAccountId"></a>

```go
func ResetDataAccountId()
```

##### `ResetEvaluationOffset` <a name="ResetEvaluationOffset" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resetEvaluationOffset"></a>

```go
func ResetEvaluationOffset()
```

##### `ResetSinceValue` <a name="ResetSinceValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.resetSinceValue"></a>

```go
func ResetSinceValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.dataAccountIdInput">DataAccountIdInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.evaluationOffsetInput">EvaluationOffsetInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.queryInput">QueryInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.sinceValueInput">SinceValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.dataAccountId">DataAccountId</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.evaluationOffset">EvaluationOffset</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.query">Query</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.sinceValue">SinceValue</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql">NrqlAlertConditionNrql</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `DataAccountIdInput`<sup>Optional</sup> <a name="DataAccountIdInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.dataAccountIdInput"></a>

```go
func DataAccountIdInput() *f64
```

- *Type:* *f64

---

##### `EvaluationOffsetInput`<sup>Optional</sup> <a name="EvaluationOffsetInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.evaluationOffsetInput"></a>

```go
func EvaluationOffsetInput() *f64
```

- *Type:* *f64

---

##### `QueryInput`<sup>Optional</sup> <a name="QueryInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.queryInput"></a>

```go
func QueryInput() *string
```

- *Type:* *string

---

##### `SinceValueInput`<sup>Optional</sup> <a name="SinceValueInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.sinceValueInput"></a>

```go
func SinceValueInput() *string
```

- *Type:* *string

---

##### `DataAccountId`<sup>Required</sup> <a name="DataAccountId" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.dataAccountId"></a>

```go
func DataAccountId() *f64
```

- *Type:* *f64

---

##### `EvaluationOffset`<sup>Required</sup> <a name="EvaluationOffset" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.evaluationOffset"></a>

```go
func EvaluationOffset() *f64
```

- *Type:* *f64

---

##### `Query`<sup>Required</sup> <a name="Query" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.query"></a>

```go
func Query() *string
```

- *Type:* *string

---

##### `SinceValue`<sup>Required</sup> <a name="SinceValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.sinceValue"></a>

```go
func SinceValue() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrqlOutputReference.property.internalValue"></a>

```go
func InternalValue() NrqlAlertConditionNrql
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionNrql">NrqlAlertConditionNrql</a>

---


### NrqlAlertConditionOutlierConfigurationDbscanOutputReference <a name="NrqlAlertConditionOutlierConfigurationDbscanOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionOutlierConfigurationDbscanOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) NrqlAlertConditionOutlierConfigurationDbscanOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.resetEvaluationGroupFacet">ResetEvaluationGroupFacet</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetEvaluationGroupFacet` <a name="ResetEvaluationGroupFacet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.resetEvaluationGroupFacet"></a>

```go
func ResetEvaluationGroupFacet()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.epsilonInput">EpsilonInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.evaluationGroupFacetInput">EvaluationGroupFacetInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.minimumPointsInput">MinimumPointsInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.epsilon">Epsilon</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.evaluationGroupFacet">EvaluationGroupFacet</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.minimumPoints">MinimumPoints</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan">NrqlAlertConditionOutlierConfigurationDbscan</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `EpsilonInput`<sup>Optional</sup> <a name="EpsilonInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.epsilonInput"></a>

```go
func EpsilonInput() *f64
```

- *Type:* *f64

---

##### `EvaluationGroupFacetInput`<sup>Optional</sup> <a name="EvaluationGroupFacetInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.evaluationGroupFacetInput"></a>

```go
func EvaluationGroupFacetInput() *string
```

- *Type:* *string

---

##### `MinimumPointsInput`<sup>Optional</sup> <a name="MinimumPointsInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.minimumPointsInput"></a>

```go
func MinimumPointsInput() *f64
```

- *Type:* *f64

---

##### `Epsilon`<sup>Required</sup> <a name="Epsilon" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.epsilon"></a>

```go
func Epsilon() *f64
```

- *Type:* *f64

---

##### `EvaluationGroupFacet`<sup>Required</sup> <a name="EvaluationGroupFacet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.evaluationGroupFacet"></a>

```go
func EvaluationGroupFacet() *string
```

- *Type:* *string

---

##### `MinimumPoints`<sup>Required</sup> <a name="MinimumPoints" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.minimumPoints"></a>

```go
func MinimumPoints() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference.property.internalValue"></a>

```go
func InternalValue() NrqlAlertConditionOutlierConfigurationDbscan
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan">NrqlAlertConditionOutlierConfigurationDbscan</a>

---


### NrqlAlertConditionOutlierConfigurationOutputReference <a name="NrqlAlertConditionOutlierConfigurationOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionOutlierConfigurationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) NrqlAlertConditionOutlierConfigurationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.putDbscan">PutDbscan</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutDbscan` <a name="PutDbscan" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.putDbscan"></a>

```go
func PutDbscan(value NrqlAlertConditionOutlierConfigurationDbscan)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.putDbscan.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan">NrqlAlertConditionOutlierConfigurationDbscan</a>

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.dbscan">Dbscan</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference">NrqlAlertConditionOutlierConfigurationDbscanOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.dbscanInput">DbscanInput</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan">NrqlAlertConditionOutlierConfigurationDbscan</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration">NrqlAlertConditionOutlierConfiguration</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Dbscan`<sup>Required</sup> <a name="Dbscan" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.dbscan"></a>

```go
func Dbscan() NrqlAlertConditionOutlierConfigurationDbscanOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscanOutputReference">NrqlAlertConditionOutlierConfigurationDbscanOutputReference</a>

---

##### `DbscanInput`<sup>Optional</sup> <a name="DbscanInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.dbscanInput"></a>

```go
func DbscanInput() NrqlAlertConditionOutlierConfigurationDbscan
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationDbscan">NrqlAlertConditionOutlierConfigurationDbscan</a>

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfigurationOutputReference.property.internalValue"></a>

```go
func InternalValue() NrqlAlertConditionOutlierConfiguration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionOutlierConfiguration">NrqlAlertConditionOutlierConfiguration</a>

---


### NrqlAlertConditionTemplateOutputReference <a name="NrqlAlertConditionTemplateOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionTemplateOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) NrqlAlertConditionTemplateOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.idInput">IdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.versionInput">VersionInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.version">Version</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate">NrqlAlertConditionTemplate</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.idInput"></a>

```go
func IdInput() *string
```

- *Type:* *string

---

##### `VersionInput`<sup>Optional</sup> <a name="VersionInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.versionInput"></a>

```go
func VersionInput() *f64
```

- *Type:* *f64

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.version"></a>

```go
func Version() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplateOutputReference.property.internalValue"></a>

```go
func InternalValue() NrqlAlertConditionTemplate
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTemplate">NrqlAlertConditionTemplate</a>

---


### NrqlAlertConditionTermList <a name="NrqlAlertConditionTermList" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionTermList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) NrqlAlertConditionTermList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.get"></a>

```go
func Get(index *f64) NrqlAlertConditionTermOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### NrqlAlertConditionTermOutputReference <a name="NrqlAlertConditionTermOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionTermOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) NrqlAlertConditionTermOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.putPrediction">PutPrediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetDisableEventCreation">ResetDisableEventCreation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetDisableHealthStatusReporting">ResetDisableHealthStatusReporting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetDuration">ResetDuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetOperator">ResetOperator</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetPrediction">ResetPrediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetPriority">ResetPriority</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetThresholdDuration">ResetThresholdDuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetThresholdOccurrences">ResetThresholdOccurrences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetTimeFunction">ResetTimeFunction</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutPrediction` <a name="PutPrediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.putPrediction"></a>

```go
func PutPrediction(value NrqlAlertConditionTermPrediction)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.putPrediction.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction">NrqlAlertConditionTermPrediction</a>

---

##### `ResetDisableEventCreation` <a name="ResetDisableEventCreation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetDisableEventCreation"></a>

```go
func ResetDisableEventCreation()
```

##### `ResetDisableHealthStatusReporting` <a name="ResetDisableHealthStatusReporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetDisableHealthStatusReporting"></a>

```go
func ResetDisableHealthStatusReporting()
```

##### `ResetDuration` <a name="ResetDuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetDuration"></a>

```go
func ResetDuration()
```

##### `ResetOperator` <a name="ResetOperator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetOperator"></a>

```go
func ResetOperator()
```

##### `ResetPrediction` <a name="ResetPrediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetPrediction"></a>

```go
func ResetPrediction()
```

##### `ResetPriority` <a name="ResetPriority" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetPriority"></a>

```go
func ResetPriority()
```

##### `ResetThresholdDuration` <a name="ResetThresholdDuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetThresholdDuration"></a>

```go
func ResetThresholdDuration()
```

##### `ResetThresholdOccurrences` <a name="ResetThresholdOccurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetThresholdOccurrences"></a>

```go
func ResetThresholdOccurrences()
```

##### `ResetTimeFunction` <a name="ResetTimeFunction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.resetTimeFunction"></a>

```go
func ResetTimeFunction()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.prediction">Prediction</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference">NrqlAlertConditionTermPredictionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.disableEventCreationInput">DisableEventCreationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.disableHealthStatusReportingInput">DisableHealthStatusReportingInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.durationInput">DurationInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.operatorInput">OperatorInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.predictionInput">PredictionInput</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction">NrqlAlertConditionTermPrediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.priorityInput">PriorityInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdDurationInput">ThresholdDurationInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdInput">ThresholdInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdOccurrencesInput">ThresholdOccurrencesInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.timeFunctionInput">TimeFunctionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.disableEventCreation">DisableEventCreation</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.disableHealthStatusReporting">DisableHealthStatusReporting</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.duration">Duration</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.operator">Operator</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.priority">Priority</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.threshold">Threshold</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdDuration">ThresholdDuration</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdOccurrences">ThresholdOccurrences</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.timeFunction">TimeFunction</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Prediction`<sup>Required</sup> <a name="Prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.prediction"></a>

```go
func Prediction() NrqlAlertConditionTermPredictionOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference">NrqlAlertConditionTermPredictionOutputReference</a>

---

##### `DisableEventCreationInput`<sup>Optional</sup> <a name="DisableEventCreationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.disableEventCreationInput"></a>

```go
func DisableEventCreationInput() interface{}
```

- *Type:* interface{}

---

##### `DisableHealthStatusReportingInput`<sup>Optional</sup> <a name="DisableHealthStatusReportingInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.disableHealthStatusReportingInput"></a>

```go
func DisableHealthStatusReportingInput() interface{}
```

- *Type:* interface{}

---

##### `DurationInput`<sup>Optional</sup> <a name="DurationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.durationInput"></a>

```go
func DurationInput() *f64
```

- *Type:* *f64

---

##### `OperatorInput`<sup>Optional</sup> <a name="OperatorInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.operatorInput"></a>

```go
func OperatorInput() *string
```

- *Type:* *string

---

##### `PredictionInput`<sup>Optional</sup> <a name="PredictionInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.predictionInput"></a>

```go
func PredictionInput() NrqlAlertConditionTermPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction">NrqlAlertConditionTermPrediction</a>

---

##### `PriorityInput`<sup>Optional</sup> <a name="PriorityInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.priorityInput"></a>

```go
func PriorityInput() *string
```

- *Type:* *string

---

##### `ThresholdDurationInput`<sup>Optional</sup> <a name="ThresholdDurationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdDurationInput"></a>

```go
func ThresholdDurationInput() *f64
```

- *Type:* *f64

---

##### `ThresholdInput`<sup>Optional</sup> <a name="ThresholdInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdInput"></a>

```go
func ThresholdInput() *f64
```

- *Type:* *f64

---

##### `ThresholdOccurrencesInput`<sup>Optional</sup> <a name="ThresholdOccurrencesInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdOccurrencesInput"></a>

```go
func ThresholdOccurrencesInput() *string
```

- *Type:* *string

---

##### `TimeFunctionInput`<sup>Optional</sup> <a name="TimeFunctionInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.timeFunctionInput"></a>

```go
func TimeFunctionInput() *string
```

- *Type:* *string

---

##### `DisableEventCreation`<sup>Required</sup> <a name="DisableEventCreation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.disableEventCreation"></a>

```go
func DisableEventCreation() interface{}
```

- *Type:* interface{}

---

##### `DisableHealthStatusReporting`<sup>Required</sup> <a name="DisableHealthStatusReporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.disableHealthStatusReporting"></a>

```go
func DisableHealthStatusReporting() interface{}
```

- *Type:* interface{}

---

##### `Duration`<sup>Required</sup> <a name="Duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.duration"></a>

```go
func Duration() *f64
```

- *Type:* *f64

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.operator"></a>

```go
func Operator() *string
```

- *Type:* *string

---

##### `Priority`<sup>Required</sup> <a name="Priority" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.priority"></a>

```go
func Priority() *string
```

- *Type:* *string

---

##### `Threshold`<sup>Required</sup> <a name="Threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.threshold"></a>

```go
func Threshold() *f64
```

- *Type:* *f64

---

##### `ThresholdDuration`<sup>Required</sup> <a name="ThresholdDuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdDuration"></a>

```go
func ThresholdDuration() *f64
```

- *Type:* *f64

---

##### `ThresholdOccurrences`<sup>Required</sup> <a name="ThresholdOccurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.thresholdOccurrences"></a>

```go
func ThresholdOccurrences() *string
```

- *Type:* *string

---

##### `TimeFunction`<sup>Required</sup> <a name="TimeFunction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.timeFunction"></a>

```go
func TimeFunction() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### NrqlAlertConditionTermPredictionOutputReference <a name="NrqlAlertConditionTermPredictionOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionTermPredictionOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) NrqlAlertConditionTermPredictionOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.resetPredictBy">ResetPredictBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.resetPreferPredictionViolation">ResetPreferPredictionViolation</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetPredictBy` <a name="ResetPredictBy" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.resetPredictBy"></a>

```go
func ResetPredictBy()
```

##### `ResetPreferPredictionViolation` <a name="ResetPreferPredictionViolation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.resetPreferPredictionViolation"></a>

```go
func ResetPreferPredictionViolation()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.predictByInput">PredictByInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.preferPredictionViolationInput">PreferPredictionViolationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.predictBy">PredictBy</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.preferPredictionViolation">PreferPredictionViolation</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction">NrqlAlertConditionTermPrediction</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `PredictByInput`<sup>Optional</sup> <a name="PredictByInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.predictByInput"></a>

```go
func PredictByInput() *f64
```

- *Type:* *f64

---

##### `PreferPredictionViolationInput`<sup>Optional</sup> <a name="PreferPredictionViolationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.preferPredictionViolationInput"></a>

```go
func PreferPredictionViolationInput() interface{}
```

- *Type:* interface{}

---

##### `PredictBy`<sup>Required</sup> <a name="PredictBy" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.predictBy"></a>

```go
func PredictBy() *f64
```

- *Type:* *f64

---

##### `PreferPredictionViolation`<sup>Required</sup> <a name="PreferPredictionViolation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.preferPredictionViolation"></a>

```go
func PreferPredictionViolation() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPredictionOutputReference.property.internalValue"></a>

```go
func InternalValue() NrqlAlertConditionTermPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTermPrediction">NrqlAlertConditionTermPrediction</a>

---


### NrqlAlertConditionTimeoutsOutputReference <a name="NrqlAlertConditionTimeoutsOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionTimeoutsOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) NrqlAlertConditionTimeoutsOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.resetCreate">ResetCreate</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetCreate` <a name="ResetCreate" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.resetCreate"></a>

```go
func ResetCreate()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.createInput">CreateInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.create">Create</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `CreateInput`<sup>Optional</sup> <a name="CreateInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.createInput"></a>

```go
func CreateInput() *string
```

- *Type:* *string

---

##### `Create`<sup>Required</sup> <a name="Create" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.create"></a>

```go
func Create() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionTimeoutsOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### NrqlAlertConditionWarningOutputReference <a name="NrqlAlertConditionWarningOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionWarningOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) NrqlAlertConditionWarningOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putPrediction">PutPrediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putThresholdGeneration">PutThresholdGeneration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putUserDefinedThreshold">PutUserDefinedThreshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetDisableEventCreation">ResetDisableEventCreation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetDisableHealthStatusReporting">ResetDisableHealthStatusReporting</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetDuration">ResetDuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetOperator">ResetOperator</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetPrediction">ResetPrediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetThreshold">ResetThreshold</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetThresholdDuration">ResetThresholdDuration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetThresholdGeneration">ResetThresholdGeneration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetThresholdOccurrences">ResetThresholdOccurrences</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetTimeFunction">ResetTimeFunction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetUserDefinedThreshold">ResetUserDefinedThreshold</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutPrediction` <a name="PutPrediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putPrediction"></a>

```go
func PutPrediction(value NrqlAlertConditionWarningPrediction)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putPrediction.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction">NrqlAlertConditionWarningPrediction</a>

---

##### `PutThresholdGeneration` <a name="PutThresholdGeneration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putThresholdGeneration"></a>

```go
func PutThresholdGeneration(value NrqlAlertConditionWarningThresholdGeneration)
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putThresholdGeneration.parameter.value"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration">NrqlAlertConditionWarningThresholdGeneration</a>

---

##### `PutUserDefinedThreshold` <a name="PutUserDefinedThreshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putUserDefinedThreshold"></a>

```go
func PutUserDefinedThreshold(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.putUserDefinedThreshold.parameter.value"></a>

- *Type:* interface{}

---

##### `ResetDisableEventCreation` <a name="ResetDisableEventCreation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetDisableEventCreation"></a>

```go
func ResetDisableEventCreation()
```

##### `ResetDisableHealthStatusReporting` <a name="ResetDisableHealthStatusReporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetDisableHealthStatusReporting"></a>

```go
func ResetDisableHealthStatusReporting()
```

##### `ResetDuration` <a name="ResetDuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetDuration"></a>

```go
func ResetDuration()
```

##### `ResetOperator` <a name="ResetOperator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetOperator"></a>

```go
func ResetOperator()
```

##### `ResetPrediction` <a name="ResetPrediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetPrediction"></a>

```go
func ResetPrediction()
```

##### `ResetThreshold` <a name="ResetThreshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetThreshold"></a>

```go
func ResetThreshold()
```

##### `ResetThresholdDuration` <a name="ResetThresholdDuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetThresholdDuration"></a>

```go
func ResetThresholdDuration()
```

##### `ResetThresholdGeneration` <a name="ResetThresholdGeneration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetThresholdGeneration"></a>

```go
func ResetThresholdGeneration()
```

##### `ResetThresholdOccurrences` <a name="ResetThresholdOccurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetThresholdOccurrences"></a>

```go
func ResetThresholdOccurrences()
```

##### `ResetTimeFunction` <a name="ResetTimeFunction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetTimeFunction"></a>

```go
func ResetTimeFunction()
```

##### `ResetUserDefinedThreshold` <a name="ResetUserDefinedThreshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.resetUserDefinedThreshold"></a>

```go
func ResetUserDefinedThreshold()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.prediction">Prediction</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference">NrqlAlertConditionWarningPredictionOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdGeneration">ThresholdGeneration</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference">NrqlAlertConditionWarningThresholdGenerationOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.userDefinedThreshold">UserDefinedThreshold</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList">NrqlAlertConditionWarningUserDefinedThresholdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.disableEventCreationInput">DisableEventCreationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.disableHealthStatusReportingInput">DisableHealthStatusReportingInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.durationInput">DurationInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.operatorInput">OperatorInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.predictionInput">PredictionInput</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction">NrqlAlertConditionWarningPrediction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdDurationInput">ThresholdDurationInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdGenerationInput">ThresholdGenerationInput</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration">NrqlAlertConditionWarningThresholdGeneration</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdInput">ThresholdInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdOccurrencesInput">ThresholdOccurrencesInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.timeFunctionInput">TimeFunctionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.userDefinedThresholdInput">UserDefinedThresholdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.disableEventCreation">DisableEventCreation</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.disableHealthStatusReporting">DisableHealthStatusReporting</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.duration">Duration</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.operator">Operator</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.threshold">Threshold</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdDuration">ThresholdDuration</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdOccurrences">ThresholdOccurrences</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.timeFunction">TimeFunction</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning">NrqlAlertConditionWarning</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Prediction`<sup>Required</sup> <a name="Prediction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.prediction"></a>

```go
func Prediction() NrqlAlertConditionWarningPredictionOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference">NrqlAlertConditionWarningPredictionOutputReference</a>

---

##### `ThresholdGeneration`<sup>Required</sup> <a name="ThresholdGeneration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdGeneration"></a>

```go
func ThresholdGeneration() NrqlAlertConditionWarningThresholdGenerationOutputReference
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference">NrqlAlertConditionWarningThresholdGenerationOutputReference</a>

---

##### `UserDefinedThreshold`<sup>Required</sup> <a name="UserDefinedThreshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.userDefinedThreshold"></a>

```go
func UserDefinedThreshold() NrqlAlertConditionWarningUserDefinedThresholdList
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList">NrqlAlertConditionWarningUserDefinedThresholdList</a>

---

##### `DisableEventCreationInput`<sup>Optional</sup> <a name="DisableEventCreationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.disableEventCreationInput"></a>

```go
func DisableEventCreationInput() interface{}
```

- *Type:* interface{}

---

##### `DisableHealthStatusReportingInput`<sup>Optional</sup> <a name="DisableHealthStatusReportingInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.disableHealthStatusReportingInput"></a>

```go
func DisableHealthStatusReportingInput() interface{}
```

- *Type:* interface{}

---

##### `DurationInput`<sup>Optional</sup> <a name="DurationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.durationInput"></a>

```go
func DurationInput() *f64
```

- *Type:* *f64

---

##### `OperatorInput`<sup>Optional</sup> <a name="OperatorInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.operatorInput"></a>

```go
func OperatorInput() *string
```

- *Type:* *string

---

##### `PredictionInput`<sup>Optional</sup> <a name="PredictionInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.predictionInput"></a>

```go
func PredictionInput() NrqlAlertConditionWarningPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction">NrqlAlertConditionWarningPrediction</a>

---

##### `ThresholdDurationInput`<sup>Optional</sup> <a name="ThresholdDurationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdDurationInput"></a>

```go
func ThresholdDurationInput() *f64
```

- *Type:* *f64

---

##### `ThresholdGenerationInput`<sup>Optional</sup> <a name="ThresholdGenerationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdGenerationInput"></a>

```go
func ThresholdGenerationInput() NrqlAlertConditionWarningThresholdGeneration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration">NrqlAlertConditionWarningThresholdGeneration</a>

---

##### `ThresholdInput`<sup>Optional</sup> <a name="ThresholdInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdInput"></a>

```go
func ThresholdInput() *f64
```

- *Type:* *f64

---

##### `ThresholdOccurrencesInput`<sup>Optional</sup> <a name="ThresholdOccurrencesInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdOccurrencesInput"></a>

```go
func ThresholdOccurrencesInput() *string
```

- *Type:* *string

---

##### `TimeFunctionInput`<sup>Optional</sup> <a name="TimeFunctionInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.timeFunctionInput"></a>

```go
func TimeFunctionInput() *string
```

- *Type:* *string

---

##### `UserDefinedThresholdInput`<sup>Optional</sup> <a name="UserDefinedThresholdInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.userDefinedThresholdInput"></a>

```go
func UserDefinedThresholdInput() interface{}
```

- *Type:* interface{}

---

##### `DisableEventCreation`<sup>Required</sup> <a name="DisableEventCreation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.disableEventCreation"></a>

```go
func DisableEventCreation() interface{}
```

- *Type:* interface{}

---

##### `DisableHealthStatusReporting`<sup>Required</sup> <a name="DisableHealthStatusReporting" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.disableHealthStatusReporting"></a>

```go
func DisableHealthStatusReporting() interface{}
```

- *Type:* interface{}

---

##### `Duration`<sup>Required</sup> <a name="Duration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.duration"></a>

```go
func Duration() *f64
```

- *Type:* *f64

---

##### `Operator`<sup>Required</sup> <a name="Operator" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.operator"></a>

```go
func Operator() *string
```

- *Type:* *string

---

##### `Threshold`<sup>Required</sup> <a name="Threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.threshold"></a>

```go
func Threshold() *f64
```

- *Type:* *f64

---

##### `ThresholdDuration`<sup>Required</sup> <a name="ThresholdDuration" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdDuration"></a>

```go
func ThresholdDuration() *f64
```

- *Type:* *f64

---

##### `ThresholdOccurrences`<sup>Required</sup> <a name="ThresholdOccurrences" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.thresholdOccurrences"></a>

```go
func ThresholdOccurrences() *string
```

- *Type:* *string

---

##### `TimeFunction`<sup>Required</sup> <a name="TimeFunction" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.timeFunction"></a>

```go
func TimeFunction() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningOutputReference.property.internalValue"></a>

```go
func InternalValue() NrqlAlertConditionWarning
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarning">NrqlAlertConditionWarning</a>

---


### NrqlAlertConditionWarningPredictionOutputReference <a name="NrqlAlertConditionWarningPredictionOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionWarningPredictionOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) NrqlAlertConditionWarningPredictionOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.resetPredictBy">ResetPredictBy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.resetPreferPredictionViolation">ResetPreferPredictionViolation</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetPredictBy` <a name="ResetPredictBy" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.resetPredictBy"></a>

```go
func ResetPredictBy()
```

##### `ResetPreferPredictionViolation` <a name="ResetPreferPredictionViolation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.resetPreferPredictionViolation"></a>

```go
func ResetPreferPredictionViolation()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.predictByInput">PredictByInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.preferPredictionViolationInput">PreferPredictionViolationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.predictBy">PredictBy</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.preferPredictionViolation">PreferPredictionViolation</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction">NrqlAlertConditionWarningPrediction</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `PredictByInput`<sup>Optional</sup> <a name="PredictByInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.predictByInput"></a>

```go
func PredictByInput() *f64
```

- *Type:* *f64

---

##### `PreferPredictionViolationInput`<sup>Optional</sup> <a name="PreferPredictionViolationInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.preferPredictionViolationInput"></a>

```go
func PreferPredictionViolationInput() interface{}
```

- *Type:* interface{}

---

##### `PredictBy`<sup>Required</sup> <a name="PredictBy" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.predictBy"></a>

```go
func PredictBy() *f64
```

- *Type:* *f64

---

##### `PreferPredictionViolation`<sup>Required</sup> <a name="PreferPredictionViolation" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.preferPredictionViolation"></a>

```go
func PreferPredictionViolation() interface{}
```

- *Type:* interface{}

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPredictionOutputReference.property.internalValue"></a>

```go
func InternalValue() NrqlAlertConditionWarningPrediction
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningPrediction">NrqlAlertConditionWarningPrediction</a>

---


### NrqlAlertConditionWarningThresholdGenerationOutputReference <a name="NrqlAlertConditionWarningThresholdGenerationOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionWarningThresholdGenerationOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string) NrqlAlertConditionWarningThresholdGenerationOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resetMaxValue">ResetMaxValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resetMinValue">ResetMinValue</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resetMultiplier">ResetMultiplier</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resetThresholdScope">ResetThresholdScope</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetMaxValue` <a name="ResetMaxValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resetMaxValue"></a>

```go
func ResetMaxValue()
```

##### `ResetMinValue` <a name="ResetMinValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resetMinValue"></a>

```go
func ResetMinValue()
```

##### `ResetMultiplier` <a name="ResetMultiplier" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resetMultiplier"></a>

```go
func ResetMultiplier()
```

##### `ResetThresholdScope` <a name="ResetThresholdScope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.resetThresholdScope"></a>

```go
func ResetThresholdScope()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.maxValueInput">MaxValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.minValueInput">MinValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.multiplierInput">MultiplierInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.thresholdScopeInput">ThresholdScopeInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.maxValue">MaxValue</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.minValue">MinValue</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.multiplier">Multiplier</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.thresholdScope">ThresholdScope</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.internalValue">InternalValue</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration">NrqlAlertConditionWarningThresholdGeneration</a></code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `MaxValueInput`<sup>Optional</sup> <a name="MaxValueInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.maxValueInput"></a>

```go
func MaxValueInput() *string
```

- *Type:* *string

---

##### `MinValueInput`<sup>Optional</sup> <a name="MinValueInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.minValueInput"></a>

```go
func MinValueInput() *string
```

- *Type:* *string

---

##### `MultiplierInput`<sup>Optional</sup> <a name="MultiplierInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.multiplierInput"></a>

```go
func MultiplierInput() *string
```

- *Type:* *string

---

##### `ThresholdScopeInput`<sup>Optional</sup> <a name="ThresholdScopeInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.thresholdScopeInput"></a>

```go
func ThresholdScopeInput() *[]*string
```

- *Type:* *[]*string

---

##### `MaxValue`<sup>Required</sup> <a name="MaxValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.maxValue"></a>

```go
func MaxValue() *string
```

- *Type:* *string

---

##### `MinValue`<sup>Required</sup> <a name="MinValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.minValue"></a>

```go
func MinValue() *string
```

- *Type:* *string

---

##### `Multiplier`<sup>Required</sup> <a name="Multiplier" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.multiplier"></a>

```go
func Multiplier() *string
```

- *Type:* *string

---

##### `ThresholdScope`<sup>Required</sup> <a name="ThresholdScope" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.thresholdScope"></a>

```go
func ThresholdScope() *[]*string
```

- *Type:* *[]*string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGenerationOutputReference.property.internalValue"></a>

```go
func InternalValue() NrqlAlertConditionWarningThresholdGeneration
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningThresholdGeneration">NrqlAlertConditionWarningThresholdGeneration</a>

---


### NrqlAlertConditionWarningUserDefinedThresholdFacetList <a name="NrqlAlertConditionWarningUserDefinedThresholdFacetList" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionWarningUserDefinedThresholdFacetList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) NrqlAlertConditionWarningUserDefinedThresholdFacetList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.get"></a>

```go
func Get(index *f64) NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference <a name="NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.resetValue">ResetValue</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `ResetValue` <a name="ResetValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.resetValue"></a>

```go
func ResetValue()
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.nameInput">NameInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.valueInput">ValueInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.value">Value</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `NameInput`<sup>Optional</sup> <a name="NameInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.nameInput"></a>

```go
func NameInput() *string
```

- *Type:* *string

---

##### `ValueInput`<sup>Optional</sup> <a name="ValueInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.valueInput"></a>

```go
func ValueInput() *string
```

- *Type:* *string

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.value"></a>

```go
func Value() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### NrqlAlertConditionWarningUserDefinedThresholdList <a name="NrqlAlertConditionWarningUserDefinedThresholdList" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionWarningUserDefinedThresholdList(terraformResource IInterpolatingParent, terraformAttribute *string, wrapsSet *bool) NrqlAlertConditionWarningUserDefinedThresholdList
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.Initializer.parameter.wrapsSet">wrapsSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `wrapsSet`<sup>Required</sup> <a name="wrapsSet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.Initializer.parameter.wrapsSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.allWithMapKey">AllWithMapKey</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.get">Get</a></code> | *No description.* |

---

##### `AllWithMapKey` <a name="AllWithMapKey" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.allWithMapKey"></a>

```go
func AllWithMapKey(mapKeyAttributeName *string) DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `mapKeyAttributeName`<sup>Required</sup> <a name="mapKeyAttributeName" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* *string

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `Get` <a name="Get" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.get"></a>

```go
func Get(index *f64) NrqlAlertConditionWarningUserDefinedThresholdOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.get.parameter.index"></a>

- *Type:* *f64

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdList.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---


### NrqlAlertConditionWarningUserDefinedThresholdOutputReference <a name="NrqlAlertConditionWarningUserDefinedThresholdOutputReference" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference"></a>

- *Implements:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent, github.com/open-constructs/cdk-terrain-go/cdktn.IResolvable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/nrqlalertcondition"

nrqlalertcondition.NewNrqlAlertConditionWarningUserDefinedThresholdOutputReference(terraformResource IInterpolatingParent, terraformAttribute *string, complexObjectIndex *f64, complexObjectIsFromSet *bool) NrqlAlertConditionWarningUserDefinedThresholdOutputReference
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer.parameter.terraformResource">terraformResource</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer.parameter.terraformAttribute">terraformAttribute</a></code> | <code>*string</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer.parameter.complexObjectIndex">complexObjectIndex</a></code> | <code>*f64</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer.parameter.complexObjectIsFromSet">complexObjectIsFromSet</a></code> | <code>*bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraformResource`<sup>Required</sup> <a name="terraformResource" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

The parent resource.

---

##### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* *string

The attribute on the parent resource this class is referencing.

---

##### `complexObjectIndex`<sup>Required</sup> <a name="complexObjectIndex" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* *f64

the index of this item in the list.

---

##### `complexObjectIsFromSet`<sup>Required</sup> <a name="complexObjectIsFromSet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* *bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.computeFqn">ComputeFqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.resolve">Resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.toString">ToString</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.putFacet">PutFacet</a></code> | *No description.* |

---

##### `ComputeFqn` <a name="ComputeFqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.computeFqn"></a>

```go
func ComputeFqn() *string
```

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(property *string) IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* *string

---

##### `Resolve` <a name="Resolve" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.resolve"></a>

```go
func Resolve(_context IResolveContext) interface{}
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.resolve.parameter._context"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.IResolveContext

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.toString"></a>

```go
func ToString() *string
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `PutFacet` <a name="PutFacet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.putFacet"></a>

```go
func PutFacet(value interface{})
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.putFacet.parameter.value"></a>

- *Type:* interface{}

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.creationStack">CreationStack</a></code> | <code>*[]*string</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.facet">Facet</a></code> | <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList">NrqlAlertConditionWarningUserDefinedThresholdFacetList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.facetInput">FacetInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.thresholdInput">ThresholdInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.threshold">Threshold</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.internalValue">InternalValue</a></code> | <code>interface{}</code> | *No description.* |

---

##### `CreationStack`<sup>Required</sup> <a name="CreationStack" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.creationStack"></a>

```go
func CreationStack() *[]*string
```

- *Type:* *[]*string

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `Facet`<sup>Required</sup> <a name="Facet" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.facet"></a>

```go
func Facet() NrqlAlertConditionWarningUserDefinedThresholdFacetList
```

- *Type:* <a href="#@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdFacetList">NrqlAlertConditionWarningUserDefinedThresholdFacetList</a>

---

##### `FacetInput`<sup>Optional</sup> <a name="FacetInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.facetInput"></a>

```go
func FacetInput() interface{}
```

- *Type:* interface{}

---

##### `ThresholdInput`<sup>Optional</sup> <a name="ThresholdInput" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.thresholdInput"></a>

```go
func ThresholdInput() *f64
```

- *Type:* *f64

---

##### `Threshold`<sup>Required</sup> <a name="Threshold" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.threshold"></a>

```go
func Threshold() *f64
```

- *Type:* *f64

---

##### `InternalValue`<sup>Optional</sup> <a name="InternalValue" id="@cdktn/provider-newrelic.nrqlAlertCondition.NrqlAlertConditionWarningUserDefinedThresholdOutputReference.property.internalValue"></a>

```go
func InternalValue() interface{}
```

- *Type:* interface{}

---



