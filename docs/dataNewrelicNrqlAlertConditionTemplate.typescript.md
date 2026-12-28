# `dataNewrelicNrqlAlertConditionTemplate` Submodule <a name="`dataNewrelicNrqlAlertConditionTemplate` Submodule" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataNewrelicNrqlAlertConditionTemplate <a name="DataNewrelicNrqlAlertConditionTemplate" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template | newrelic_nrql_alert_condition_template}.

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer"></a>

```typescript
import { dataNewrelicNrqlAlertConditionTemplate } from '@cdktn/provider-newrelic'

new dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate(scope: Construct, id: string, config: DataNewrelicNrqlAlertConditionTemplateConfig)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.id">id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig">DataNewrelicNrqlAlertConditionTemplateConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig">DataNewrelicNrqlAlertConditionTemplateConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addOverride">addOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.overrideLogicalId">overrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetOverrideLogicalId">resetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toHclTerraform">toHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toMetadata">toMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toTerraform">toTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addDependsOn">addDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getAnyMapAttribute">getAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanAttribute">getBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanMapAttribute">getBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getListAttribute">getListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberAttribute">getNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberListAttribute">getNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberMapAttribute">getNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringAttribute">getStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringMapAttribute">getStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.instanceFqn">instanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.interpolationForAttribute">interpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetAccountId">resetAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetId">resetId</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toString"></a>

```typescript
public toString(): string
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.with"></a>

```typescript
public with(mixins: ...IMixin[]): IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.with.parameter.mixins"></a>

- *Type:* ...constructs.IMixin[]

The mixins to apply.

---

##### `addOverride` <a name="addOverride" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addOverride"></a>

```typescript
public addOverride(path: string, value: any): void
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addOverride.parameter.path"></a>

- *Type:* string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addOverride.parameter.value"></a>

- *Type:* any

---

##### `overrideLogicalId` <a name="overrideLogicalId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.overrideLogicalId"></a>

```typescript
public overrideLogicalId(newLogicalId: string): void
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `resetOverrideLogicalId` <a name="resetOverrideLogicalId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetOverrideLogicalId"></a>

```typescript
public resetOverrideLogicalId(): void
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `toHclTerraform` <a name="toHclTerraform" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toHclTerraform"></a>

```typescript
public toHclTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `toMetadata` <a name="toMetadata" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toMetadata"></a>

```typescript
public toMetadata(): any
```

##### `toTerraform` <a name="toTerraform" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toTerraform"></a>

```typescript
public toTerraform(): any
```

Adds this resource to the terraform JSON output.

##### `addDependsOn` <a name="addDependsOn" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addDependsOn"></a>

```typescript
public addDependsOn(dependency: ITerraformDependable): void
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `getAnyMapAttribute` <a name="getAnyMapAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getAnyMapAttribute"></a>

```typescript
public getAnyMapAttribute(terraformAttribute: string): {[ key: string ]: any}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanAttribute` <a name="getBooleanAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanAttribute"></a>

```typescript
public getBooleanAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getBooleanMapAttribute` <a name="getBooleanMapAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanMapAttribute"></a>

```typescript
public getBooleanMapAttribute(terraformAttribute: string): {[ key: string ]: boolean}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getListAttribute` <a name="getListAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getListAttribute"></a>

```typescript
public getListAttribute(terraformAttribute: string): string[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberAttribute` <a name="getNumberAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberAttribute"></a>

```typescript
public getNumberAttribute(terraformAttribute: string): number
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberListAttribute` <a name="getNumberListAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberListAttribute"></a>

```typescript
public getNumberListAttribute(terraformAttribute: string): number[]
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getNumberMapAttribute` <a name="getNumberMapAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberMapAttribute"></a>

```typescript
public getNumberMapAttribute(terraformAttribute: string): {[ key: string ]: number}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringAttribute` <a name="getStringAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringAttribute"></a>

```typescript
public getStringAttribute(terraformAttribute: string): string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `getStringMapAttribute` <a name="getStringMapAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringMapAttribute"></a>

```typescript
public getStringMapAttribute(terraformAttribute: string): {[ key: string ]: string}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `instanceFqn` <a name="instanceFqn" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.instanceFqn"></a>

```typescript
public instanceFqn(key: string | number): string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.instanceFqn.parameter.key"></a>

- *Type:* string | number

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `interpolationForAttribute` <a name="interpolationForAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.interpolationForAttribute"></a>

```typescript
public interpolationForAttribute(terraformAttribute: string): IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `resetAccountId` <a name="resetAccountId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetAccountId"></a>

```typescript
public resetAccountId(): void
```

##### `resetId` <a name="resetId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetId"></a>

```typescript
public resetId(): void
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformElement">isTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformDataSource">isTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport">generateConfigForImport</a></code> | Generates CDKTN code for importing a DataNewrelicNrqlAlertConditionTemplate resource upon running "cdktn plan <stack-name>". |

---

##### `isConstruct` <a name="isConstruct" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isConstruct"></a>

```typescript
import { dataNewrelicNrqlAlertConditionTemplate } from '@cdktn/provider-newrelic'

dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isConstruct(x: any)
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isConstruct.parameter.x"></a>

- *Type:* any

Any object.

---

##### `isTerraformElement` <a name="isTerraformElement" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformElement"></a>

```typescript
import { dataNewrelicNrqlAlertConditionTemplate } from '@cdktn/provider-newrelic'

dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformElement(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformElement.parameter.x"></a>

- *Type:* any

---

##### `isTerraformDataSource` <a name="isTerraformDataSource" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformDataSource"></a>

```typescript
import { dataNewrelicNrqlAlertConditionTemplate } from '@cdktn/provider-newrelic'

dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformDataSource(x: any)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformDataSource.parameter.x"></a>

- *Type:* any

---

##### `generateConfigForImport` <a name="generateConfigForImport" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport"></a>

```typescript
import { dataNewrelicNrqlAlertConditionTemplate } from '@cdktn/provider-newrelic'

dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: TerraformProvider)
```

Generates CDKTN code for importing a DataNewrelicNrqlAlertConditionTemplate resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataNewrelicNrqlAlertConditionTemplate to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataNewrelicNrqlAlertConditionTemplate that should be imported.

Refer to the {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the DataNewrelicNrqlAlertConditionTemplate to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.cdktfStack">cdktfStack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.fqn">fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.friendlyUniqueId">friendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformMetaArguments">terraformMetaArguments</a></code> | <code>{[ key: string ]: any}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformResourceType">terraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformGeneratorMetadata">terraformGeneratorMetadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.dependsOn">dependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.name">name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.version">version</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.accountIdInput">accountIdInput</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityDomainInput">entityDomainInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityTypeInput">entityTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.idInput">idInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.keyInput">keyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.standardKeyInput">standardKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.accountId">accountId</a></code> | <code>number</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityDomain">entityDomain</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityType">entityType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.id">id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.key">key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.standardKey">standardKey</a></code> | <code>string</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.node"></a>

```typescript
public readonly node: Node;
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktfStack`<sup>Required</sup> <a name="cdktfStack" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.cdktfStack"></a>

```typescript
public readonly cdktfStack: TerraformStack;
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.fqn"></a>

```typescript
public readonly fqn: string;
```

- *Type:* string

---

##### `friendlyUniqueId`<sup>Required</sup> <a name="friendlyUniqueId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.friendlyUniqueId"></a>

```typescript
public readonly friendlyUniqueId: string;
```

- *Type:* string

---

##### `terraformMetaArguments`<sup>Required</sup> <a name="terraformMetaArguments" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformMetaArguments"></a>

```typescript
public readonly terraformMetaArguments: {[ key: string ]: any};
```

- *Type:* {[ key: string ]: any}

---

##### `terraformResourceType`<sup>Required</sup> <a name="terraformResourceType" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformResourceType"></a>

```typescript
public readonly terraformResourceType: string;
```

- *Type:* string

---

##### `terraformGeneratorMetadata`<sup>Optional</sup> <a name="terraformGeneratorMetadata" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformGeneratorMetadata"></a>

```typescript
public readonly terraformGeneratorMetadata: TerraformProviderGeneratorMetadata;
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.dependsOn"></a>

```typescript
public readonly dependsOn: string[];
```

- *Type:* string[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.name"></a>

```typescript
public readonly name: string;
```

- *Type:* string

---

##### `version`<sup>Required</sup> <a name="version" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.version"></a>

```typescript
public readonly version: number;
```

- *Type:* number

---

##### `accountIdInput`<sup>Optional</sup> <a name="accountIdInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.accountIdInput"></a>

```typescript
public readonly accountIdInput: number;
```

- *Type:* number

---

##### `entityDomainInput`<sup>Optional</sup> <a name="entityDomainInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityDomainInput"></a>

```typescript
public readonly entityDomainInput: string;
```

- *Type:* string

---

##### `entityTypeInput`<sup>Optional</sup> <a name="entityTypeInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityTypeInput"></a>

```typescript
public readonly entityTypeInput: string;
```

- *Type:* string

---

##### `idInput`<sup>Optional</sup> <a name="idInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.idInput"></a>

```typescript
public readonly idInput: string;
```

- *Type:* string

---

##### `keyInput`<sup>Optional</sup> <a name="keyInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.keyInput"></a>

```typescript
public readonly keyInput: string;
```

- *Type:* string

---

##### `standardKeyInput`<sup>Optional</sup> <a name="standardKeyInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.standardKeyInput"></a>

```typescript
public readonly standardKeyInput: string;
```

- *Type:* string

---

##### `accountId`<sup>Required</sup> <a name="accountId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.accountId"></a>

```typescript
public readonly accountId: number;
```

- *Type:* number

---

##### `entityDomain`<sup>Required</sup> <a name="entityDomain" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityDomain"></a>

```typescript
public readonly entityDomain: string;
```

- *Type:* string

---

##### `entityType`<sup>Required</sup> <a name="entityType" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityType"></a>

```typescript
public readonly entityType: string;
```

- *Type:* string

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

---

##### `standardKey`<sup>Required</sup> <a name="standardKey" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.standardKey"></a>

```typescript
public readonly standardKey: string;
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.tfResourceType">tfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.tfResourceType"></a>

```typescript
public readonly tfResourceType: string;
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataNewrelicNrqlAlertConditionTemplateConfig <a name="DataNewrelicNrqlAlertConditionTemplateConfig" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.Initializer"></a>

```typescript
import { dataNewrelicNrqlAlertConditionTemplate } from '@cdktn/provider-newrelic'

const dataNewrelicNrqlAlertConditionTemplateConfig: dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig = { ... }
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.count">count</a></code> | <code>number \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.dependsOn">dependsOn</a></code> | <code>cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.forEach">forEach</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.provisioners">provisioners</a></code> | <code>cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.entityDomain">entityDomain</a></code> | <code>string</code> | The domain of the entities the standard applies to, e.g. `INFRA`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.entityType">entityType</a></code> | <code>string</code> | The type of the entities the standard applies to, e.g. `HOST`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.key">key</a></code> | <code>string</code> | The template's key, unique within the standard, e.g. `infrastructure_agent`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.standardKey">standardKey</a></code> | <code>string</code> | The standard's key, unique within the entity type, e.g. `cpu_usage`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.accountId">accountId</a></code> | <code>number</code> | The New Relic account ID to read the standard in. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.id">id</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#id \| DataNewrelicNrqlAlertConditionTemplate#id}. |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.connection"></a>

```typescript
public readonly connection: SSHProvisionerConnection | WinrmProvisionerConnection;
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.count"></a>

```typescript
public readonly count: number | TerraformCount;
```

- *Type:* number | cdktn.TerraformCount

---

##### `dependsOn`<sup>Optional</sup> <a name="dependsOn" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.dependsOn"></a>

```typescript
public readonly dependsOn: ITerraformDependable[];
```

- *Type:* cdktn.ITerraformDependable[]

---

##### `forEach`<sup>Optional</sup> <a name="forEach" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.forEach"></a>

```typescript
public readonly forEach: ITerraformIterator;
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.lifecycle"></a>

```typescript
public readonly lifecycle: TerraformResourceLifecycle;
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.provider"></a>

```typescript
public readonly provider: TerraformProvider;
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.provisioners"></a>

```typescript
public readonly provisioners: (FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner)[];
```

- *Type:* cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner[]

---

##### `entityDomain`<sup>Required</sup> <a name="entityDomain" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.entityDomain"></a>

```typescript
public readonly entityDomain: string;
```

- *Type:* string

The domain of the entities the standard applies to, e.g. `INFRA`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#entity_domain | DataNewrelicNrqlAlertConditionTemplate#entity_domain}

---

##### `entityType`<sup>Required</sup> <a name="entityType" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.entityType"></a>

```typescript
public readonly entityType: string;
```

- *Type:* string

The type of the entities the standard applies to, e.g. `HOST`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#entity_type | DataNewrelicNrqlAlertConditionTemplate#entity_type}

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.key"></a>

```typescript
public readonly key: string;
```

- *Type:* string

The template's key, unique within the standard, e.g. `infrastructure_agent`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#key | DataNewrelicNrqlAlertConditionTemplate#key}

---

##### `standardKey`<sup>Required</sup> <a name="standardKey" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.standardKey"></a>

```typescript
public readonly standardKey: string;
```

- *Type:* string

The standard's key, unique within the entity type, e.g. `cpu_usage`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#standard_key | DataNewrelicNrqlAlertConditionTemplate#standard_key}

---

##### `accountId`<sup>Optional</sup> <a name="accountId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.accountId"></a>

```typescript
public readonly accountId: number;
```

- *Type:* number

The New Relic account ID to read the standard in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#account_id | DataNewrelicNrqlAlertConditionTemplate#account_id}

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.id"></a>

```typescript
public readonly id: string;
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#id | DataNewrelicNrqlAlertConditionTemplate#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---



